import runpy
import unittest
from pathlib import Path


runner = Path(__file__).resolve().parents[1] / "counter-runner.py"
run_counter = runpy.run_path(str(runner), init_globals={"learner_source": ""})["run_counter"]


class CounterSpacingTests(unittest.TestCase):
    def test_space_after_print_is_normal_python(self):
        result = run_counter('print ( "Good morning!" )')
        self.assertEqual(result["output"], ["Good morning!"])
        self.assertFalse(result["marginAdjusted"])

    def test_margin_on_simple_lines_keeps_spaces_inside_text(self):
        result = run_counter('  drink = "Masala  chai"\n\tprint (drink)\n print("  Takeaway")')
        self.assertIsNone(result["error"])
        self.assertEqual(result["output"], ["Masala  chai", "  Takeaway"])
        self.assertTrue(result["marginAdjusted"])

    def test_error_after_cleanup_points_to_original_line(self):
        result = run_counter('\n  price = 15\n  print(prize)')
        self.assertTrue(result["marginAdjusted"])
        self.assertEqual((result["error"]["name"], result["error"]["line"]), ("NameError", 3))

    def test_real_blocks_keep_their_structure(self):
        result = run_counter('def call():\n    for drink in ["Chai", "Tea"]:\n        print (drink)\ncall()')
        self.assertIsNone(result["error"])
        self.assertEqual(result["output"], ["Chai", "Tea"])
        self.assertFalse(result["marginAdjusted"])

    def test_invalid_blocks_keep_their_errors(self):
        for program, line in [
            ('def call():\nprint ("Chai")', 2),
            ('for cup in [1, 2]:\nprint(cup)', 2),
            ('def call():\n    print("Chai")\n        print("Tea")', 3),
        ]:
            with self.subTest(program=program):
                result = run_counter(program)
                self.assertEqual((result["error"]["name"], result["error"]["line"]), ("IndentationError", line))
                self.assertFalse(result["marginAdjusted"])

    def test_multiline_text_never_loses_its_margin(self):
        text = 'note = """Chai\n  Rs 15"""\nprint(note)'
        self.assertEqual(run_counter(text)["output"], ["Chai", "  Rs 15"])
        result = run_counter("  " + text)
        self.assertEqual(result["error"]["name"], "IndentationError")
        self.assertFalse(result["marginAdjusted"])


if __name__ == "__main__":
    unittest.main()
