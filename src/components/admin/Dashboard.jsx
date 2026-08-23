import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getOrders, getProducts, getUsers } from "../../api";

function Dashboard() {
  const [summary, setSummary] = useState({ products: 0, customers: 0, orders: 0, revenue: 0 });
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    Promise.all([getProducts(), getUsers(), getOrders()]).then(
      ([productsResponse, usersResponse, ordersResponse]) => {
        const orderList = ordersResponse.data;
        setOrders(orderList);
        setSummary({
          products: productsResponse.data.length,
          customers: usersResponse.data.filter((user) => user.role === "customer").length,
          orders: orderList.length,
          revenue: orderList.reduce((sum, order) => sum + Number(order.total), 0),
        });
      }
    );
  }, []);

  // Doanh thu gộp theo từng ngày, chỉ tính đơn chưa bị hủy.
  const revenueByDay = useMemo(() => {
    const map = {};
    orders
      .filter((order) => order.status !== "Đã hủy")
      .forEach((order) => {
        // Dùng key ISO yyyy-mm-dd để sort chính xác, tránh parse lại chuỗi đã định dạng vi-VN.
        const isoDay = order.createdAt.slice(0, 10);
        if (!map[isoDay]) {
          map[isoDay] = { revenue: 0, label: new Date(order.createdAt).toLocaleDateString("vi-VN") };
        }
        map[isoDay].revenue += Number(order.total);
      });
    return Object.entries(map)
      .sort(([isoDayA], [isoDayB]) => isoDayA.localeCompare(isoDayB))
      .map(([, { label, revenue }]) => ({ day: label, revenue }));
  }, [orders]);

  // Top 5 sản phẩm bán chạy theo tổng số lượng đã bán.
  const topProducts = useMemo(() => {
    const map = {};
    orders
      .filter((order) => order.status !== "Đã hủy")
      .forEach((order) => {
        order.items.forEach((item) => {
          map[item.title] = (map[item.title] || 0) + Number(item.quantity);
        });
      });
    return Object.entries(map)
      .map(([title, quantity]) => ({ title, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [orders]);

  return (
    <>
      <h1>Tổng quan</h1>
      <div className="summary-grid">
        <article><span>Sản phẩm</span><strong>{summary.products}</strong></article>
        <article><span>Khách hàng</span><strong>{summary.customers}</strong></article>
        <article><span>Đơn hàng</span><strong>{summary.orders}</strong></article>
        <article><span>Doanh thu</span><strong>{summary.revenue.toLocaleString("vi-VN")} đ</strong></article>
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h2>Doanh thu theo ngày</h2>
          {revenueByDay.length === 0 ? (
            <p>Chưa có dữ liệu đơn hàng.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueByDay}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis tickFormatter={(value) => `${(value / 1000).toLocaleString("vi-VN")}k`} />
                <Tooltip formatter={(value) => `${Number(value).toLocaleString("vi-VN")} đ`} />
                <Line type="monotone" dataKey="revenue" stroke="#e84b2c" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h2>Top 5 món bán chạy</h2>
          {topProducts.length === 0 ? (
            <p>Chưa có dữ liệu đơn hàng.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={topProducts} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="title" width={140} />
                <Tooltip formatter={(value) => `${value} phần`} />
                <Bar dataKey="quantity" fill="#e84b2c" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
