import { Link, Outlet, useNavigate } from "react-router-dom";
import "../../css/Admin.css";

function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <h2>Vy Food Admin</h2>
        <Link to="/admin">Tổng quan</Link>
        <Link to="/admin/products">Sản phẩm</Link>
        <Link to="/admin/customers">Khách hàng</Link>
        <Link to="/admin/orders">Đơn hàng</Link>
        <Link to="/admin/reviews">Đánh giá</Link>
        <Link to="/">Xem cửa hàng</Link>
        <button onClick={logout}>Đăng xuất</button>
      </aside>
      <section className="admin__content">
        <Outlet />
      </section>
    </div>
  );
}

export default AdminLayout;
