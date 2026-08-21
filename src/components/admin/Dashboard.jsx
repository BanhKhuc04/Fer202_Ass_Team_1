import { useEffect, useState } from "react";
import { getOrders, getProducts, getUsers } from "../../api";

function Dashboard() {
  const [summary, setSummary] = useState({ products: 0, customers: 0, orders: 0, revenue: 0 });

  useEffect(() => {
    Promise.all([getProducts(), getUsers(), getOrders()]).then(
      ([productsResponse, usersResponse, ordersResponse]) => {
        const orders = ordersResponse.data;
        setSummary({
          products: productsResponse.data.length,
          customers: usersResponse.data.filter((user) => user.role === "customer").length,
          orders: orders.length,
          revenue: orders.reduce((sum, order) => sum + Number(order.total), 0),
        });
      }
    );
  }, []);

  return (
    <>
      <h1>Tổng quan</h1>
      <div className="summary-grid">
        <article><span>Sản phẩm</span><strong>{summary.products}</strong></article>
        <article><span>Khách hàng</span><strong>{summary.customers}</strong></article>
        <article><span>Đơn hàng</span><strong>{summary.orders}</strong></article>
        <article><span>Doanh thu</span><strong>{summary.revenue.toLocaleString("vi-VN")} đ</strong></article>
      </div>
    </>
  );
}

export default Dashboard;
