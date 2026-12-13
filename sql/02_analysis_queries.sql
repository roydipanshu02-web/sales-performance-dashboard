-- Monthly Sales Trend + Running Total
CREATE OR REPLACE VIEW vw_monthly_sales AS
SELECT
    TO_CHAR(order_date, 'YYYY-MM') AS year_month,
    ROUND(SUM(sales), 2) AS monthly_sales,
    ROUND(SUM(SUM(sales)) OVER (ORDER BY TO_CHAR(order_date, 'YYYY-MM')), 2) AS running_total
FROM fact_sales
GROUP BY TO_CHAR(order_date, 'YYYY-MM')
ORDER BY year_month;

-- Top 10 Products by Revenue using RANK()
SELECT * FROM (
    SELECT
        p.product_name,
        p.category,
        ROUND(SUM(f.sales), 2) AS total_sales,
        RANK() OVER (ORDER BY SUM(f.sales) DESC) AS sales_rank
    FROM fact_sales f
    JOIN dim_product p ON f.product_id = p.product_id
    GROUP BY p.product_name, p.category
)
WHERE sales_rank <= 10;