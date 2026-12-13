import json
import os
import pandas as pd

RAW_PATH = "data/raw_sales.csv"
CLEAN_CSV_PATH = "data/cleaned_sales.csv"
DASHBOARD_JSON_PATH = "dashboard/public/sales_data.json"

df = pd.read_csv(RAW_PATH, encoding="latin1")
raw_rows = len(df)
raw_sales_sum = df["Sales"].sum()

# 1. Standardize column names
df.columns = [c.strip().lower().replace(" ", "_").replace("-", "_") for c in df.columns]

# 2. Parse dates safely and drop invalid dates
df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce", dayfirst=True)
df = df.dropna(subset=["order_date", "order_id", "product_name", "sales"])

# 3. Remove duplicates and negative/zero amounts
df = df.drop_duplicates()
df = df[df["sales"] > 0]
if "quantity" in df.columns:
    df = df[df["quantity"] > 0]

# 4. Add year_month column for trend analysis
df["year_month"] = df["order_date"].dt.to_period("M").astype(str)

# 5. Reconcile totals
clean_rows = len(df)
clean_sales_sum = df["sales"].sum()
print(f"Raw rows: {raw_rows} | Clean rows: {clean_rows}")
print(f"Raw sales: {raw_sales_sum:,.2f} | Clean sales: {clean_sales_sum:,.2f}")

# 6. Export cleaned CSV for Oracle SQL & Power BI
df.to_csv(CLEAN_CSV_PATH, index=False)

# 7. Export JSON for the Vercel React dashboard
os.makedirs(os.path.dirname(DASHBOARD_JSON_PATH), exist_ok=True)
records = df[
    ["order_id", "order_date", "year_month", "region", "category", "product_name", "sales"]
].copy()
records["order_date"] = records["order_date"].dt.strftime("%Y-%m-%d")
records.to_json(DASHBOARD_JSON_PATH, orient="records")
print(f"Saved {CLEAN_CSV_PATH} and {DASHBOARD_JSON_PATH}")