---
layout: project
permalink: /projects/ecg-forecasting/
title: Graph recurrent networks for ECG forecasting
topic: "NSF HDR ML Hackathon · Time series"
position: 3
illustration: ecg
excerpt: "I forecast ECG signals from multichannel neural activity and tested how well the model generalized across recording sessions."
---

## Learning across channels and time

I used graph convolutions to model interactions between channels and a three-layer gated recurrent unit to track how the signals evolved. With scheduled sampling, the model learned to continue a forecast from its own predictions.

## Evaluating a change of session

On the in-distribution evaluation, the model achieved **R² = 0.80** and a mean squared error of **32,925**, outperforming the ARIMA and exponential smoothing baselines.

Recording conditions can change from one session to the next. I evaluated performance on held-out sessions separately to assess how sensitive the model was to those changes. The project ranked 17th on the hackathon leaderboard at the time of evaluation.

I implemented the model in PyTorch and processed the time series with NumPy and pandas.
