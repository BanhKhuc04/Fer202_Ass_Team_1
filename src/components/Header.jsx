import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../images/vy-food.png";
import "../css/Header.css";

function Header() {
  const navigate = useNavigate();
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  const displayName = user?.role === "admin" ? "Quản trị viên" : user?.name;

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <header className="header">
      <Link className="header__brand" to="/">
        <img src={logo} alt="Vy Food" />
      </Link>

      <nav className="header__menu">
        <Link to="/">Trang chủ</Link>
        <Link to="/wishlist">Yêu thích</Link>
        <Link to="/cart">Giỏ hàng</Link>
        {user?.role === "admin" && <Link to="/admin">Quản trị</Link>}
        {user ? (
          <div className="account-menu">
            <button
              className="account-menu__button"
              type="button"
              onClick={() => setShowAccountMenu(!showAccountMenu)}
            >
              <span className="account-menu__avatar">
                {displayName?.charAt(0).toUpperCase()}
              </span>
              <span>
                <small>Xin chào</small>
                <strong>{displayName}</strong>
              </span>
              <span>⌄</span>
            </button>

            {showAccountMenu && (
              <div className="account-menu__dropdown">
                <Link to="/account" onClick={() => setShowAccountMenu(false)}>
                  Thông tin tài khoản
                </Link>
                <Link to="/account?tab=orders" onClick={() => setShowAccountMenu(false)}>
                  Lịch sử đặt món
                </Link>
                <button type="button" onClick={handleLogout}>Đăng xuất</button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">Đăng nhập</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
