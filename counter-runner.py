"""Run a learner's program and collect the lines, values and text the café can display."""
import ast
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


def run_counter(source):
    output = BoardOutput()
    trace = []
    calls = {}
    error = None
    margin_adjusted = False
    namespace = {"__name__": "__main__"}
    pending_lines = {}

    def capture(frame, event, arg):
        if frame.f_code.co_filename != "counter.py":
            return None
        if event == "call" and frame.f_code.co_name != "<module>":
            name = frame.f_code.co_name
            calls[name] = calls.get(name, 0) + 1
        if event not in ("line", "return") or len(trace) >= 120:
            return capture
        # A line event fires before the instruction runs. The next event in
        # this frame lets us show the values left by the previous instruction.
        finished_line = pending_lines.pop(frame, None)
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
    return {"output":output.getvalue().splitlines(), "error":error, "trace":trace,
            "calls":calls, "marginAdjusted":margin_adjusted}


json.dumps(run_counter(learner_source), ensure_ascii=False)
