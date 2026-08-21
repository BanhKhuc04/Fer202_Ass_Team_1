import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getOrdersByUser, updateUser } from "../../api";
import "../../css/Account.css";

function Account() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [user, setUser] = useState(currentUser);
  const [orders, setOrders] = useState([]);
  const tab = searchParams.get("tab") || "profile";

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    getOrdersByUser(currentUser.id).then((response) => setOrders(response.data));
  }, []);

  if (!user) return null;

  const handleChange = (event) => {
    setUser({ ...user, [event.target.name]: event.target.value });
  };

  const handleSave = async (event) => {
    event.preventDefault();
    const response = await updateUser(user.id, user);
    localStorage.setItem("currentUser", JSON.stringify(response.data));
    setUser(response.data);
    alert("Cập nhật thông tin thành công.");
  };

  return (
    <main className="container account-page">
      <aside className="account-sidebar">
        <div className="account-sidebar__user">
          <span>{user.name?.charAt(0).toUpperCase()}</span>
          <div><small>Tài khoản của</small><strong>{user.name}</strong></div>
        </div>
        <button
          className={tab === "profile" ? "active" : ""}
          onClick={() => setSearchParams({ tab: "profile" })}
        >
          Thông tin tài khoản
        </button>
        <button
          className={tab === "orders" ? "active" : ""}
          onClick={() => setSearchParams({ tab: "orders" })}
        >
          Lịch sử đặt món
        </button>
      </aside>

      <section className="account-content">
        {tab === "profile" ? (
          <>
            <h1>Thông tin tài khoản</h1>
            <form className="form-card profile-form" onSubmit={handleSave}>
              <label>Họ và tên
                <input name="name" required value={user.name || ""} onChange={handleChange} />
              </label>
              <label>Email
                <input value={user.email || ""} disabled />
              </label>
              <label>Số điện thoại
                <input name="phone" value={user.phone || ""} onChange={handleChange} />
              </label>
              <label>Địa chỉ
                <textarea name="address" value={user.address || ""} onChange={handleChange} />
              </label>
              <button type="submit">Lưu thay đổi</button>
            </form>
          </>
        ) : (
          <>
            <h1>Lịch sử đặt món</h1>
            {orders.length === 0 ? (
              <div className="empty-orders">
                <h3>Bạn chưa có đơn hàng nào</h3>
                <Link className="button" to="/">Đặt món ngay</Link>
              </div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <article className="order-card" key={order.id}>
                    <div>
                      <strong>Đơn hàng #{order.id}</strong>
                      <small>{new Date(order.createdAt).toLocaleString("vi-VN")}</small>
                    </div>
                    <span className="order-status">{order.status}</span>
                    <span>{order.items?.length || 0} món</span>
                    <strong>{Number(order.total).toLocaleString("vi-VN")} đ</strong>
                    <Link to={`/orders/${order.id}`}>Xem chi tiết →</Link>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Account;
