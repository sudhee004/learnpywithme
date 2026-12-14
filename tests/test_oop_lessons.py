import io
import json
import shutil
import subprocess
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path


root = Path(__file__).resolve().parents[1]


def run_example(lesson):
    source = compile("\n".join(lesson["code"]), lesson["id"], "exec")
    output, steps, pending = io.StringIO(), [], {}

    def trace(frame, event, arg):
        if frame.f_code.co_filename != lesson["id"]:
            return None
        # A lesson can highlight a call both before and after its method runs.
        if event in ("line", "return") and frame in pending:
            line, before = pending.pop(frame)
            steps.append((line, before, output.getvalue()))
        if event == "line":
            pending[frame] = frame.f_lineno, output.getvalue()
            steps.append((frame.f_lineno, output.getvalue(), output.getvalue()))
        return trace

    previous = sys.gettrace()
    with redirect_stdout(output):
        try:
            sys.settrace(trace)
            exec(source, {"__name__": "__main__"})
        finally:
            sys.settrace(previous)
    return steps, output.getvalue()


@unittest.skipUnless(shutil.which("node"), "Node.js is needed to read course.js")
class OopLessonTests(unittest.TestCase):
    def test_highlights_and_console_follow_python(self):
        read_lessons = r"""
            const files = ['counter-lessons.js', 'input-lesson.js', 'token-lesson.js',
                'collection-lessons.js', 'list-lesson.js', 'dictionary-lesson.js',
                'set-lesson.js', 'course.js'];
            const source = files.map(f => require('fs').readFileSync(f, 'utf8')).join('\n');
            const lessons = require('vm').runInNewContext(source + '\nlessons');
            process.stdout.write(JSON.stringify(lessons));
        """
        data = subprocess.check_output(["node", "-e", read_lessons], cwd=root)
        lessons = {item["id"]: item for item in json.loads(data)}
        for key in ("classes", "methods", "inheritance", "encapsulation",
                    "polymorphism", "abstraction", "interfaces"):
            with self.subTest(lesson=key):
                lesson = lessons[key]
                steps, output = run_example(lesson)
                remaining = iter(steps)
                console = ""
                for frame in lesson["frames"]:
                    before = console
                    if "print" in frame:
                        console += frame["print"] + "\n"
                    self.assertIn((frame["line"], before, console), remaining, frame["title"])
                self.assertEqual(console, output)


if __name__ == "__main__":
    unittest.main()
