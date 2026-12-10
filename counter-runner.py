"""Run a learner's program and collect the lines, values and text the café can display."""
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


def run_counter(source):
    output = BoardOutput()
    trace = []
    calls = {}
    error = None
    namespace = {"__name__": "__main__"}

    def capture(frame, event, arg):
        if frame.f_code.co_filename != "counter.py":
            return None
        if event == "call" and frame.f_code.co_name != "<module>":
            name = frame.f_code.co_name
            calls[name] = calls.get(name, 0) + 1
        if event in ("line", "return") and len(trace) < 120 and frame.f_lineno > 0:
            values = {}
            for scope in (namespace, frame.f_locals):
                for name, value in scope.items():
                    if name.startswith("_") or len(values) >= 8:
                        continue
                    if type(value) is types.FunctionType:
                        values[name] = {"$type":"function", "value":name + "()"}
                    elif type(value) in (int, bool, float, str):
                        values[name] = {"$type":type(value).__name__, "value":repr(value)[:100]}
            trace.append({"line":frame.f_lineno, "output":output.getvalue().splitlines(), "memory":values})
        return capture

    try:
        program = compile(source, "counter.py", "exec")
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
    return {"output":output.getvalue().splitlines(), "error":error, "trace":trace, "calls":calls}


json.dumps(run_counter(learner_source), ensure_ascii=False)
