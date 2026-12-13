# Data Quality Report

## 1. Source & Reconciliation
- **Source Dataset:** Kaggle Superstore Sales (`data/raw_sales.csv`)
- **Raw Row Count:** [9,800]
- **Cleaned Row Count:** [9800]
- **Raw Total Sales:** $[2,261,536.78]
- **Cleaned Total Sales:** $[2,261,536.78]
- **Variance:** Within 0.1% acceptance threshold

## 2. Cleaning & Test Cases Verified
- **Date Parsing:** Standardized `Order Date` (`DD/MM/YYYY`) using `dayfirst=True`; dropped rows with unparseable dates.
- **Null Handling:** Dropped rows missing `order_id`, `order_date`, `product_name`, or `sales`.
- **Duplicate Removal:** Removed exact duplicate rows using `drop_duplicates()`.
- **Invalid Amounts:** Filtered out non-positive `sales <= 0` and `quantity <= 0` records.
- **Column Standardization:** Converted all headers to `snake_case`.