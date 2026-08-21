import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getOrderById } from "../../api";
import Loading from "../Loading";
import "../../css/Account.css";

function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) return navigate("/login");

    getOrderById(id)
      .then((response) => {
        const data = response.data;
        if (data.userId !== currentUser.id && currentUser.role !== "admin") {
          setError("Bạn không có quyền xem đơn hàng này.");
          return;
        }
        setOrder(data);
      })
      .catch(() => setError("Không tìm thấy đơn hàng."));
  }, [id]);

  if (error) return <p className="message message--error">{error}</p>;
  if (!order) return <Loading />;

  return (
    <main className="container order-detail">
      <Link to="/account?tab=orders">← Quay lại lịch sử đặt món</Link>
      <div className="order-detail__heading">
        <div>
          <h1>Chi tiết đơn hàng #{order.id}</h1>
          <p>Đặt lúc {new Date(order.createdAt).toLocaleString("vi-VN")}</p>
        </div>
        <span className="order-status">{order.status}</span>
      </div>

      <div className="order-detail__layout">
        <section className="order-products">
          <h2>Các món đã đặt</h2>
          {order.items?.map((item) => (
            <div className="order-product" key={item.id}>
              <div><strong>{item.title}</strong><small>Số lượng: {item.quantity}</small></div>
              <span>{Number(item.price * item.quantity).toLocaleString("vi-VN")} đ</span>
            </div>
          ))}
          <div className="order-total">
            <span>Tổng thanh toán</span>
            <strong>{Number(order.total).toLocaleString("vi-VN")} đ</strong>
          </div>
        </section>

        <aside className="delivery-card">
          <h2>Thông tin nhận hàng</h2>
          <p><strong>{order.name}</strong></p>
          <p>{order.phone}</p>
          <p>{order.address}</p>
        </aside>
      </div>
    </main>
  );
}

export default OrderDetail;
