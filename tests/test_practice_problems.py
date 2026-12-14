import json
import runpy
import shutil
import subprocess
import unittest
from pathlib import Path


root = Path(__file__).resolve().parents[1]
runner = root / "counter-runner.py"
run_counter = runpy.run_path(str(runner), init_globals={"learner_source": ""})["run_counter"]


@unittest.skipUnless(shutil.which("node"), "Node.js is needed to read practice-problems.js")
class PracticeProblemTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        read_problems = r"""
            const source = require("fs").readFileSync("practice-problems.js", "utf8");
            const problems = require("vm").runInNewContext(source + "\npracticeProblems");
            process.stdout.write(JSON.stringify(problems));
        """
        data = subprocess.check_output(["node", "-e", read_problems], cwd=root)
        cls.problems = {problem["id"]: problem for problem in json.loads(data)}

    def test_solutions_print_the_target_lines(self):
        for key in ("shop-sign", "stall-intro", "ticket-price", "snack-ticket",
                    "change-snack", "delivery-gate"):
            with self.subTest(problem=key):
                problem = self.problems[key]
                result = run_counter(problem["solution"])
                self.assertIsNone(result["error"])
                self.assertEqual(result["output"], problem["expected"])

    def test_fix_starters_show_the_intended_mistakes(self):
        broken_sign = run_counter(self.problems["shop-sign"]["starter"])
        self.assertEqual(broken_sign["error"]["name"], "SyntaxError")
        for key, wrong_output in [("ticket-price", ["Badam milk", "Rs price"]),
                                  ("change-snack", ["Idli"])]:
            with self.subTest(problem=key):
                problem = self.problems[key]
                result = run_counter(problem["starter"])
                self.assertIsNone(result["error"])
                self.assertEqual(result["output"], wrong_output)
                self.assertNotEqual(result["output"], problem["expected"])

    def test_write_starters_are_blank(self):
        for key in ("stall-intro", "snack-ticket", "delivery-gate"):
            with self.subTest(problem=key):
                self.assertEqual(self.problems[key]["starter"], "")

    def test_variable_solutions_change_the_same_name(self):
        for key in ("change-snack", "delivery-gate"):
            with self.subTest(problem=key):
                problem = self.problems[key]
                rule = problem["reassign"]
                trace = run_counter(problem["solution"])["trace"]
                values = [step["memory"][rule["name"]]["text"] for step in trace
                          if rule["name"] in step["memory"]]
                self.assertGreaterEqual(len(values), 2)
                self.assertEqual((values[0], values[-1]), (rule["from"], rule["to"]))


if __name__ == "__main__":
    unittest.main()
