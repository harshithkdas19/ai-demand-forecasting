import unittest
import pandas as pd
from app import backtest, scores
from streamlit.testing.v1 import AppTest

class Tests(unittest.TestCase):
    data = pd.read_csv("hour.csv")

    def test_future_target(self):
        original = backtest(self.data)
        changed = self.data.copy()
        changed.loc[changed.index[-1], "cnt"] += 999
        self.assertTrue(original.forecast.equals(backtest(changed).forecast))
        self.assertLess(scores(original)["forecast"], scores(original)["last_week"])

    def test_ui(self):
        page = AppTest.from_file("app.py").run(timeout=60)
        self.assertFalse(page.exception)
        self.assertEqual(len(page.metric), 3)
