---
layout: project
permalink: /projects/mortgage-rate-lock-in/
title: Mortgage rate lock-in and housing supply
topic: "Housing markets · Forecasting"
position: 4
illustration: housing
excerpt: "I studied how the gap between existing and current mortgage rates relates to new housing listings across U.S. states."
code: https://github.com/Guruzeta/Golden-handcuffs-Lockin-effects-on-housing-supply
---

## Building the panel

A homeowner who moves may have to replace a low-rate mortgage with a more expensive one. I wanted to understand how this gap relates to the number of homes listed for sale, and how that relationship varies with local labor markets.

I built an automated pipeline that combined **24 macroeconomic series** from the Federal Reserve’s FRED API with national and state housing indicators in a panel of **67 variables**. I used principal component analysis, LASSO and k-means to examine how the indicators varied together.

## Forecasting listings

I compared XGBoost with a seasonal ARIMA model with external predictors (SARIMAX). In this evaluation, XGBoost reduced root mean squared error by **more than 30% nationally** and **more than 70% at the state level**.

SHAP analysis suggested that the association between lock-in and fewer listings was stronger in weaker labor markets. The model also captured nonlinear differences across local industry mixes. These patterns describe the forecasts and leave the causal effect of lock-in open.
