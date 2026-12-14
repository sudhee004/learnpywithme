"""Run a learner's program and collect the lines, values and text the café can display."""
import ast
import builtins
import contextlib
import inspect
import io
import json
import sys
import types


class BoardOutput(io.StringIO):
    def write(self, value):
        if self.tell() + len(value) > 6000:
            raise ValueError("The board can show up to 6000 characters per run.")
        return super().write(value)


def compile_counter(source, practice=False):
    try:
        if practice:
            tree = ast.parse(source, "counter.py")
            # Pyodide already owns the event loop. A standalone asyncio.run(job())
            # from the lesson should await that job on the browser's existing loop.
            for statement in tree.body:
                if not isinstance(statement, ast.Expr):
                    continue
                call = statement.value
                if (isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
                        and isinstance(call.func.value, ast.Name) and call.func.value.id == "asyncio"
                        and call.func.attr == "run" and len(call.args) == 1 and not call.keywords):
                    statement.value = ast.copy_location(ast.Await(call.args[0]), call)
            return compile(tree, "counter.py", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT), False
        return compile(source, "counter.py", "exec"), False
    except IndentationError as exc:
        if exc.msg != "unexpected indent":
            raise
        # A phone can leave a margin on an otherwise independent instruction.
        # Only adjust single-line statements. Blocks and multiline text keep their whitespace.
        flush_left = "\n".join(line.lstrip(" \t") for line in source.split("\n"))
        try:
            tree = ast.parse(flush_left, "counter.py")
        except SyntaxError:
            tree = None
        if tree is None or any(
            stmt.lineno != stmt.end_lineno or not isinstance(stmt, (ast.Assign, ast.Expr))
            for stmt in tree.body
        ):
            raise
        return compile(tree, "counter.py", "exec"), True


def queue_tools(source, visited):
    tools = set()
    has_loop = False
    for node in ast.walk(ast.parse(source)):
        if getattr(node, "lineno", None) not in visited:
            continue
        if isinstance(node, ast.For):
            has_loop = True
        elif isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "range":
            tools.add("range")
        elif isinstance(node, ast.Break):
            tools.add("break")
        elif isinstance(node, ast.Continue):
            tools.add("continue")
    if not has_loop:
        tools.discard("range")
    return sorted(tools)


# Record the ideas a learner actually reaches. A comment, a printed keyword
# or code inside an unused function should not count as using that feature.
def practice_tools(source, visited):
    features = {
        ast.List: "list", ast.Dict: "dict", ast.Set: "set", ast.Tuple: "tuple",
        ast.Subscript: "index", ast.Slice: "slice", ast.JoinedStr: "format",
        ast.Compare: "compare", ast.If: "if", ast.IfExp: "if", ast.For: "for",
        ast.While: "while", ast.Break: "break", ast.Continue: "continue",
        ast.Return: "return", ast.Import: "import", ast.ImportFrom: "import",
        ast.Try: "try", ast.ExceptHandler: "except", ast.ClassDef: "class",
        ast.ListComp: "comprehension", ast.Yield: "yield", ast.YieldFrom: "yield",
        ast.AsyncFunctionDef: "async", ast.Await: "await",
    }
    operations = {ast.Add: "add-value", ast.Sub: "subtract", ast.Mult: "multiply"}
    accepted_names = {"append", "get", "union", "title", "int", "len", "input", "range",
                      "ceil", "list", "set", "tuple", "dict", "write_text", "read_text",
                      "super", "next", "Protocol", "abstractmethod"}
    found = set()
    for node in ast.walk(ast.parse(source, "counter.py")):
        if getattr(node, "lineno", None) not in visited:
            continue
        if isinstance(node, ast.Tuple) and isinstance(node.ctx, ast.Store):
            found.add("unpack")
        elif type(node) in features:
            found.add(features[type(node)])
        if isinstance(node, (ast.BinOp, ast.AugAssign)) and type(node.op) in operations:
            found.add(operations[type(node.op)])
        if isinstance(node, ast.ClassDef):
            if node.bases:
                found.add("inheritance")
            for member in node.body:
                if isinstance(member, ast.FunctionDef):
                    found.add("__init__" if member.name == "__init__" else "method")
        if isinstance(node, ast.FunctionDef):
            found.add("def")
            if node.args.defaults or any(node.args.kw_defaults):
                found.add("default")
            if node.decorator_list:
                found.add("decorator")
        if isinstance(node, ast.Call):
            name = getattr(node.func, "id", None) or getattr(node.func, "attr", None)
            if name in accepted_names:
                found.add(name)
        if isinstance(node, (ast.Name, ast.Attribute)):
            name = getattr(node, "id", None) or getattr(node, "attr", None)
            if name in {"Protocol", "abstractmethod"}:
                found.add(name)
    return sorted(found)


async def run_lesson(source, replies=None, inspect_queue=False, practice=False):
    output = BoardOutput()
    trace = []
    calls = {}
    error = None
    margin_adjusted = False
    namespace = {"__name__": "__main__"}
    pending_lines = {}
    visited = set()
    input_log = []

    if replies is not None:
        answers = iter(replies)

        def customer_input(prompt="", /):
            try:
                answer = next(answers)
            except StopIteration:
                raise EOFError("No customer replies left for this input().") from None
            input_log.append({"prompt": str(prompt), "answer": answer})
            return answer

        # Keep the prompts on the order slip and only printed lines on the ticket.
        namespace["__builtins__"] = {**vars(builtins), "input": customer_input}

    def capture(frame, event, arg):
        if frame.f_code.co_filename != "counter.py":
            return None
        if (inspect_queue or practice) and event == "line":
            visited.add(frame.f_lineno)
        if event == "call" and frame.f_code.co_name != "<module>":
            name = frame.f_code.co_name
            calls[name] = calls.get(name, 0) + 1
        if event not in ("line", "return"):
            return capture
        at_limit = len(trace) >= 120
        if at_limit and (event != "return" or frame.f_code.co_name != "<module>"):
            return capture
        # A line event fires before the instruction runs. The next event in
        # this frame lets us show the values left by the previous instruction.
        finished_line = frame.f_lineno if at_limit else pending_lines.pop(frame, None)
        if finished_line is not None:
            values = {}
            # Module locals already live in namespace. Accessing f_locals here
            # can interfere with temporary comprehension variables on Python 3.12.
            scopes = (namespace,) if frame.f_code.co_name == "<module>" else (namespace, frame.f_locals)
            for scope in scopes:
                for name, value in scope.items():
                    if name.startswith("_") or len(values) >= 8:
                        continue
                    if type(value) is types.FunctionType:
                        values[name] = {"$type":"function", "value":name + "()"}
                    elif type(value) in (int, bool, float, str):
                        values[name] = {"$type":type(value).__name__, "value":repr(value)[:100]}
                        if type(value) is str:
                            values[name]["text"] = value[:100]
            trace.append({"line":finished_line, "output":output.getvalue().splitlines(), "memory":values})
            if at_limit:
                trace[-1]["afterLimit"] = True
        if event == "line" and frame.f_lineno > 0:
            pending_lines[frame] = frame.f_lineno
        return capture

    try:
        program, margin_adjusted = compile_counter(source, practice)
        with contextlib.redirect_stdout(output):
            sys.settrace(capture)
            try:
                if program.co_flags & inspect.CO_COROUTINE:
                    await eval(program, namespace)
                else:
                    exec(program, namespace)
            finally:
                sys.settrace(None)
    except BaseException as exc:
        line = getattr(exc, "lineno", None)
        tb = exc.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == "counter.py":
                line = tb.tb_lineno
            tb = tb.tb_next
        error = {"name":type(exc).__name__, "message":getattr(exc, "msg", str(exc))[:350], "line":line}
    used = queue_tools(source, visited) if inspect_queue and not error and not margin_adjusted else []
    tools = []
    if practice and not error:
        analysed = "\n".join(line.lstrip(" \t") for line in source.split("\n")) if margin_adjusted else source
        tools = practice_tools(analysed, visited)
    return {"tools":tools, "output":output.getvalue().splitlines(), "error":error, "trace":trace, "queueTools":used,
            "calls":calls, "marginAdjusted":margin_adjusted, "inputs":input_log}


def run_counter(source, replies=None, inspect_queue=False, practice=False):
    """Synchronous entry point for the offline checks."""
    import asyncio
    return asyncio.run(run_lesson(source, replies, inspect_queue, practice))


async def browser_result():
    result = await run_lesson(learner_source, json.loads(learner_replies_json), inspect_queue, is_practice)
    return json.dumps(result, ensure_ascii=False)
