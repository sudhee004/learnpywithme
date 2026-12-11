import runpy
import unittest
from pathlib import Path


runner = Path(__file__).resolve().parents[1] / "counter-runner.py"
run_counter = runpy.run_path(str(runner), init_globals={"learner_source": ""})["run_counter"]


class CounterTraceTests(unittest.TestCase):
    def test_reassignment_changes_the_order_on_its_own_line(self):
        result = run_counter('drink = "Masala chai"\nprint(drink)\ndrink = "Ginger chai"\nprint(drink)')
        moments = [(m["line"], m["memory"]["drink"]["text"], m["output"]) for m in result["trace"]]
        self.assertEqual(moments, [
            (1, "Masala chai", []),
            (2, "Masala chai", ["Masala chai"]),
            (3, "Ginger chai", ["Masala chai"]),
            (4, "Ginger chai", ["Masala chai", "Ginger chai"]),
        ])

    def test_a_call_captures_its_return_before_the_next_assignment(self):
        result = run_counter('def choose():\n    return "Ginger chai"\ndrink = choose()\nprint(drink)')
        self.assertIsNone(result["error"])
        self.assertEqual([m["line"] for m in result["trace"]], [1, 2, 3, 4])
        self.assertEqual(result["calls"], {"choose": 1})
        self.assertEqual(result["trace"][2]["memory"]["drink"]["text"], "Ginger chai")
