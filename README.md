# NexusLead Pro

NexusLead Pro is a lightweight, browser-based campaign forecasting dashboard. It combines campaign inputs, response-rate assumptions, a calculated sales funnel, and a proportional six-month revenue chart in a responsive glassmorphism interface.

## Run locally

No build step, package installation, or server is required. Open `index.html` in a modern browser. An internet connection is needed to load the Plus Jakarta Sans font from Google Fonts; the dashboard uses a sans-serif fallback if the font is unavailable.

## Use the calculator

1. Choose a language and currency for number and currency formatting.
2. Enter total revenue and average order value.
3. Adjust the Prospect Response Rate and Lead Response Rate sliders.
4. Review the projected prospects, leads, customers, and six-month chart as the values update.

Campaign dates are optional. Select both a start and end date to show the matching months in the chart; the forecast is distributed across those months by the number of days in the selected range. The chart heading and campaign title update to match the displayed month count and period. If neither date is selected, the chart shows the default six-month view. A partial or reversed date range is flagged until corrected.

### Forecast formulas

Each funnel stage rounds up to a whole number:

```text
Customers = ceil(Total Revenue / Average Order Value)
Leads     = ceil(Customers * 100 / Lead Response Rate)
Prospects = ceil(Leads * 100 / Prospect Response Rate)
```

Both response rates must be between 1% and 100%. Revenue may be zero; average order value must be greater than zero.

The progress bars show the funnel relationship: prospects are the full pipeline, leads are shown as a share of prospects, and customers as a share of leads.

### Six-month chart

With no selected date range, the chart displays Prospects, Leads, and Customers across January–June using a fixed illustrative monthly profile with weights `0.72, 0.84, 0.78, 1.05, 1.18, 1.43`. It normalizes the weights for each metric so the monthly amounts represent the funnel totals. For a selected date range, it shows each month touched by the interval and allocates the manually calculated funnel totals in proportion to the days in that month that fall within the interval. Hovering or focusing a bar shows the exact month, metric, and value. These values are projections, not historical campaign data.

## Project files

- `index.html` — semantic dashboard structure and form controls.
- `style.css` — responsive dark glassmorphism theme, chart, and control styling.
- `script.js` — validation, funnel calculations, locale-aware formatting, progress bars, and chart rendering.

The interface supports English, Bulgarian, Spanish, and Japanese text and number formatting, and USD, EUR, GBP, and CAD currency formatting. Changing the language translates the dashboard and updates the locale used for numbers and currency.