import json
import runpy
import shutil
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch


root = Path(__file__).resolve().parents[1]
run_counter = runpy.run_path(str(root / "counter-runner.py"))["run_counter"]


def practice_run(problem, code):
    replies = problem.get("order", {}).get("sample", [])
    if problem["lesson"] != "files":
        return run_counter(code, replies, practice=True)

    # The browser creates a fresh filesystem for every run. Keep local test
    # data off disk and fail a read if a previous run would have been needed.
    files = {}

    def write(path, text, encoding=None):
        files[path] = text
        return len(text)

    with patch.object(Path, "write_text", write), patch.object(Path, "read_text",
            lambda path, encoding=None: files[path]):
        return run_counter(code, replies, practice=True)


load_data = r"""
const fs = require("fs"), vm = require("vm");
const scripts = [...fs.readFileSync("index.html", "utf8").matchAll(/<script defer src="([\w-]+\.js)/g)]
    .map(m=>m[1]).filter(file=>file!=="site-analytics.js" && file!=="app.js");
const data = vm.createContext({});
for(const file of scripts) vm.runInContext(fs.readFileSync(file, "utf8"), data, {filename:file});
"""


@unittest.skipUnless(shutil.which("node"), "Node.js is needed to load the course data")
class PracticeProblemTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        read = load_data + """
const info = vm.runInContext("({ids:lessons.map(l=>l.id),problems:practiceProblems})", data);
process.stdout.write(JSON.stringify(info));
"""
        info = json.loads(subprocess.check_output(["node", "-e", read], cwd=root))
        cls.lessons = info["ids"]
        cls.questions = info["problems"]

    def test_two_distinct_questions_in_course_order(self):
        self.assertEqual([p["lesson"] for p in self.questions],
                         [lesson for lesson in self.lessons for _ in range(2)])
        self.assertEqual([p["kind"] for p in self.questions], ["fix", "write"] * len(self.lessons))
        self.assertEqual(len({p["id"] for p in self.questions}), len(self.questions))
        for p in self.questions:
            with self.subTest(p["id"]):
                self.assertRegex(p["id"], r"^[a-z0-9-]+$")
                self.assertTrue(p["task"] and p["hint"] and p["expected"] and p["solution"])
                self.assertEqual(bool(p["starter"]), p["kind"] == "fix")

    def test_solutions_pass_python_and_practice_checker(self):
        runs = []
        for problem in self.questions:
            with self.subTest(problem["id"]):
                result = practice_run(problem, problem["solution"])
                runs.append(result)
                self.assertIsNone(result["error"])
                self.assertEqual(result["output"], problem["expected"])
                self.assertTrue(set(problem.get("tools", [])).issubset(result["tools"]), result["tools"])
        check = load_data + """
data.runs = JSON.parse(fs.readFileSync(0,"utf8"));
const hints = vm.runInContext("practiceProblems.map((p,i)=>practiceHint(p,runs[i]))", data);
process.stdout.write(JSON.stringify(hints));
"""
        hints = json.loads(subprocess.check_output(["node", "-e", check], cwd=root,
                                                   input=json.dumps(runs).encode()))
        self.assertEqual([(p["id"], h) for p, h in zip(self.questions, hints) if h], [])

    def test_fix_starters_show_the_intended_mistakes(self):
        for p in self.questions:
            if p["kind"] != "fix":
                continue
            with self.subTest(p["id"]):
                result = practice_run(p, p["starter"])
                self.assertTrue(result["error"] or result["output"] != p["expected"])

    def test_unexecuted_code_and_printed_keywords_do_not_count(self):
        result = run_counter('print("yield")\nif False:\n    for i in range(3):\n        break', practice=True)
        self.assertFalse({"yield", "range", "for", "break"}.intersection(result["tools"]))

    def test_alternate_drink_and_count(self):
        for p in self.questions:
            if not p.get("order"):
                continue
            result = run_counter(p["solution"], ["Nimbu pani", "4"], practice=True)
            self.assertEqual(result["output"], ["Nimbu pani x 4", "Total: Rs " + str(p["order"]["price"] * 4)])
            self.assertEqual(len(result["inputs"]), 2)

    def test_variable_solutions_change_the_same_name(self):
        for problem in self.questions:
            if "reassign" not in problem:
                continue
            rule = problem["reassign"]
            trace = practice_run(problem, problem["solution"])["trace"]
            values = [step["memory"][rule["name"]]["text"] for step in trace
                      if rule["name"] in step["memory"]]
            self.assertGreaterEqual(len(values), 2)
            self.assertEqual((values[0], values[-1]), (rule["from"], rule["to"]))


if __name__ == "__main__":
    unittest.main()
