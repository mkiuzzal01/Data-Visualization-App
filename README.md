# Data Visualization App

A React, Vite, and D3.js analytics application visualizing end-year intensity, likelihood, and relevance metrics with interactive hover tooltips.

## Features
- Fetches visualization data from `http://localhost:5000/all-data` via Axios
- Grouped multi-metric D3.js bar chart with ordinal color scale and legend
- Interactive hover tooltip showing country, topic, region, and year

## Tech Stack
- React 18, Vite, React Router v6
- D3.js v7, Axios, Tailwind CSS, DaisyUI

## Components
- `Home` — Fetches and filters valid `end_year` dataset records
- `EndYearChart` — D3 SVG chart, axes, legend, and tooltip overlay
- `Loading` / `SideBar` / `Layout` — Shared layout and loading state

## Run Locally
```bash
npm install
npm run dev
```
