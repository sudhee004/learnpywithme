"""Run a learner's program and collect the lines, values and text the café can display."""
import ast
import builtins
import contextlib
import io
import json
import sys
import types


class BoardOutput(io.StringIO):
    def write(self, value):
        if self.tell() + len(value) > 6000:
            raise ValueError("The board can show up to 6000 characters per run.")
        return super().write(value)


def compile_counter(source):
    try:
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


def run_counter(source, replies=None, inspect_queue=False):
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
        if inspect_queue and event == "line":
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
            for scope in (namespace, frame.f_locals):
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
        program, margin_adjusted = compile_counter(source)
        with contextlib.redirect_stdout(output):
            sys.settrace(capture)
            try:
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
    return {"output":output.getvalue().splitlines(), "error":error, "trace":trace, "queueTools":used,
            "calls":calls, "marginAdjusted":margin_adjusted, "inputs":input_log}


json.dumps(run_counter(learner_source, json.loads(globals().get("learner_replies_json", "null")),
                       globals().get("inspect_queue", False)), ensure_ascii=False)
