# Sales Performance Dashboard

**Live Interactive Dashboard:** `[Paste your Vercel URL here after Step 7]`

## Problem Statement
Analyze retail sales transactions to track revenue trends, regional performance, and top-selling products, reconciling metrics across Python, Oracle SQL, Power BI, and a live web dashboard.

## KPI Definitions
- **Total Sales:** Sum of valid transaction revenue (`sales > 0`).
- **Total Orders:** Count of distinct `order_id` values.
- **Average Order Value (AOV):** `Total Sales / Total Orders`.
- **Top Region:** Region generating the highest cumulative sales.
- **Top Category:** Product category generating the highest cumulative sales.

## Tech Stack
- **Data Cleaning:** Python (`pandas`)
- **Database & Analytics:** Oracle SQL (Star Schema DDL, Views, `RANK()` Window Functions)
- **Web Dashboard:** React, Vite, Recharts (Deployed on Vercel)
- **BI Reporting:** Power BI Desktop (`.pbix`)

## Project Structure
- `data/` — Raw and cleaned sales CSV files
- `python/` — `clean_sales.py` data cleaning and JSON export script
- `sql/` — `01_ddl.sql` (star schema) and `02_analysis_queries.sql` (KPIs & window functions)
- `dashboard/` — Vite + React interactive dashboard
- `powerbi/` — Power BI `.pbix` deliverable
- `docs/` — Data quality report, star schema diagram, and insights summary

## Run Locally
1. Clean data: `python python/clean_sales.py`
2. Start dashboard: `cd dashboard && npm install && npm run dev`

## Demo video Link
1. -[Watch Project Demo Video](https://drive.google.com/file/d/1ddYJVF_Y2EtgghQuRdmAlxEGrhojr8dy/view?usp=drive_link)