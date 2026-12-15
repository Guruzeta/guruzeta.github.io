---
layout: project
permalink: /projects/structural-monitoring/
title: Structural health monitoring from sensor time series
topic: "Sensor physics · 17 structural states"
position: 1
illustration: sensors
excerpt: "I used vibration measurements from four floors of a building to detect structural damage and classify its severity."
---

## Learning the healthy response

The sensor data contained 34.8 million entries. I trained a multivariate LSTM to predict how each floor would accelerate in response to an excitation. The difference between the predicted and measured acceleration gave me a way to flag changes in the building.

On the healthy test data, the mean squared error was **0.00278**. In a heavily damaged state, it rose to **0.0347**, about 12.5 times as large.

## Distinguishing damage states

An unusually large error tells us something has changed. To identify the structural state, I used frequency features from the fast Fourier transform and Welch’s estimate of the power spectral density. A separate multinomial classifier achieved **85.29% accuracy across 17 structural states**.

I built the forecasting model in PyTorch and used SciPy, NumPy, pandas and scikit-learn for signal processing and classification.
