# AI Demand Forecasting

[**Open interactive demo**](https://harshithkdas19.github.io/ai-demand-forecasting/)

**Forecasting.** On 2,129 comparable hours in October–December 2012, mean absolute error fell from 70.60 to 53.68 rides per hour (24.0%). The model refits at each month boundary and uses calendar fields and exact timestamp lags of 24, 48, 168 and 336 hours. The 24-hour forecast assumes the latest lag is available. Hours without a weekly comparison are omitted. Neither rider subtotals nor future weather enter the model. Inspect large misses before using this historical result for planning.

## Run locally

Double-click **start-local.bat** on Windows or run the following command from this folder with Python installed. Open http://127.0.0.1:8082/ and press Ctrl+C in the terminal to stop.

~~~sh
python -m http.server 8082 --bind 127.0.0.1 --directory docs
~~~

## Full Python app

Use Python 3.12 in a virtual environment. The browser demo uses saved results. The Streamlit app runs the analysis and supports CSV exports.

~~~sh
python -m pip install -r requirements.txt
python -m unittest -v
python -m streamlit run app.py --server.port 8502
~~~

Run **python build_demo.py** to refresh docs/data.js after changing inputs.

## Data attribution

Unmodified hour.csv from Hadi Fanaee-T, [Bike Sharing](https://doi.org/10.24432/C5W894), UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Capital Bikeshare, 2011–2012. See also Fanaee-T and Gama, [Event labeling combining ensemble detectors and background knowledge](https://doi.org/10.1007/s13748-013-0040-3).

