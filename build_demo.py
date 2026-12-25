"""Regenerate the static demo data from the repository root."""
import json
from pathlib import Path
import pandas as pd
from app import backtest
data = pd.read_csv("hour.csv")
pred = backtest(data).round(3)
pred.index = pred.index.strftime("%m-%d %H")
payload = dict(pred=pred.reset_index().values.tolist())
Path("docs/data.js").write_text("const lab="+json.dumps(payload,allow_nan=False)+";", encoding="utf8")
