import runpy
import unittest
from pathlib import Path


runner = Path(__file__).resolve().parents[1] / "counter-runner.py"
run_counter = runpy.run_path(str(runner), init_globals={"learner_source": ""})["run_counter"]


class CounterTraceTests(unittest.TestCase):
    def test_cancelled_token_skips_and_closing_token_stops(self):
        source = ('for token in range(1, 7):\n'
                  '    if token == 2:\n        continue\n'
                  '    if token == 5:\n        break\n'
                  '    print(token)')
        result = run_counter(source, inspect_queue=True)
        self.assertIsNone(result["error"])
        self.assertEqual(result["output"], ["1", "3", "4"])
        self.assertEqual(result["queueTools"], ["break", "continue", "range"])
        self.assertEqual(result["trace"][-1]["memory"]["token"]["value"], "5")

    def test_printed_keywords_and_unvisited_block_do_not_satisfy_queue_task(self):
        source = 'print("range continue break")\nif False:\n    for n in range(2):\n        break'
        self.assertEqual(run_counter(source, inspect_queue=True)["queueTools"], [])

    def test_queue_can_store_the_range_before_looping(self):
        source = 'numbers = range(1, 4)\nfor n in numbers:\n    print(n)'
        self.assertEqual(run_counter(source, inspect_queue=True)["queueTools"], ["range"])

    def test_long_queue_final_moment_contains_the_last_printed_order(self):
        result = run_counter('for token in range(1, 101):\n    print(token)', inspect_queue=True)
        final = result["trace"][-1]
        self.assertTrue(final["afterLimit"])
        self.assertEqual(final["output"], result["output"])
        self.assertEqual(final["memory"]["token"]["value"], "100")

    def test_customer_replies_feed_python_in_order_and_only_print_reaches_ticket(self):
        result = run_counter('drink = input("Drink? ")\ncups = int(input("Cups? "))\nprint(drink, cups * 15)',
                             ["Ginger chai", "3"])
        self.assertIsNone(result["error"])
        self.assertEqual(result["output"], ["Ginger chai 45"])
        self.assertEqual([item["prompt"] for item in result["inputs"]], ["Drink? ", "Cups? "])
        self.assertEqual(result["trace"][1]["memory"]["cups"]["$type"], "int")

    def test_invalid_or_missing_reply_reports_the_actual_line(self):
        source = 'drink = input()\ncups = int(input())\nprint(cups)'
        for replies, name in [(["Chai", "two"], "ValueError"), (["Chai"], "EOFError")]:
            with self.subTest(replies=replies):
                result = run_counter(source, replies)
                self.assertEqual((result["error"]["name"], result["error"]["line"]), (name, 2))
                self.assertEqual(result["output"], [])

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
