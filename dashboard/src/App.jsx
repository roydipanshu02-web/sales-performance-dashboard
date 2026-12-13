import { useEffect, useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from "recharts";

export default function App() {
  const [data, setData] = useState([]);
  const [region, setRegion] = useState("All");
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");

  useEffect(() => {
    fetch("/sales_data.json")
      .then((res) => res.json())
      .then(setData);
  }, []);

  const regions = useMemo(() => ["All", ...new Set(data.map((d) => d.region))], [data]);
  const categories = useMemo(() => ["All", ...new Set(data.map((d) => d.category))], [data]);
  const years = useMemo(
    () => ["All", ...new Set(data.map((d) => d.year_month.slice(0, 4))).values()].sort(),
    [data]
  );

  const filtered = useMemo(() => {
    return data.filter((d) => {
      if (region !== "All" && d.region !== region) return false;
      if (category !== "All" && d.category !== category) return false;
      if (year !== "All" && !d.year_month.startsWith(year)) return false;
      return true;
    });
  }, [data, region, category, year]);

  const kpis = useMemo(() => {
    const totalSales = filtered.reduce((acc, d) => acc + d.sales, 0);
    const uniqueOrders = new Set(filtered.map((d) => d.order_id)).size;
    const aov = uniqueOrders ? totalSales / uniqueOrders : 0;

    const byRegion = {};
    const byCat = {};
    filtered.forEach((d) => {
      byRegion[d.region] = (byRegion[d.region] || 0) + d.sales;
      byCat[d.category] = (byCat[d.category] || 0) + d.sales;
    });

    const topRegion = Object.entries(byRegion).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
    const topCategory = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";

    return { totalSales, uniqueOrders, aov, topRegion, topCategory };
  }, [filtered]);

  const monthlyTrend = useMemo(() => {
    const map = {};
    filtered.forEach((d) => {
      map[d.year_month] = (map[d.year_month] || 0) + d.sales;
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, sales]) => ({ month, sales: Math.round(sales) }));
  }, [filtered]);

  const topProducts = useMemo(() => {
    const map = {};
    filtered.forEach((d) => {
      map[d.product_name] = (map[d.product_name] || 0) + d.sales;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, sales]) => ({
        name: name.length > 25 ? name.slice(0, 25) + "..." : name,
        sales: Math.round(sales),
      }));
  }, [filtered]);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Sales Performance Dashboard</h1>

      {/* 3 Slicers */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
        <label>
          Region:{" "}
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            {regions.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <label>
          Category:{" "}
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Year:{" "}
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
      </div>

      {/* 5 KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        <KpiCard label="Total Sales" value={`$${kpis.totalSales.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} />
        <KpiCard label="Total Orders" value={kpis.uniqueOrders.toLocaleString()} />
        <KpiCard label="Avg Order Value" value={`$${kpis.aov.toFixed(2)}`} />
        <KpiCard label="Top Region" value={kpis.topRegion} />
        <KpiCard label="Top Category" value={kpis.topCategory} />
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div>
          <h3>Monthly Sales Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div>
          <h3>Top 10 Products by Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={140} />
              <Tooltip />
              <Bar dataKey="sales" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value }) {
  return (
    <div style={{ padding: "16px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "#f9fafb" }}>
      <div style={{ fontSize: "13px", color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: "22px", fontWeight: "bold", marginTop: "4px" }}>{value}</div>
    </div>
  );
}