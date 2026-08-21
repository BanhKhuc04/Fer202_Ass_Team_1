import { Link } from "react-router-dom";
import logo from "../images/vy-food.png";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <section className="footer__about">
          <img src={logo} alt="Vy Food" />
          <p>
            Vy Food mang những món ăn ngon đến tận nhà bạn với cách đặt món
            nhanh chóng và thuận tiện.
          </p>
        </section>

        <section>
          <h3>Liên kết</h3>
          <Link to="/">Trang chủ</Link>
          <Link to="/cart">Giỏ hàng</Link>
          <Link to="/account">Tài khoản</Link>
          <Link to="/account?tab=orders">Lịch sử đặt món</Link>
        </section>

        <section>
          <h3>Liên hệ</h3>
          <p>Điện thoại: 0123 456 789</p>
          <p>Email: vyfood@gmail.com</p>
          <p>Địa chỉ: Hà Nội, Việt Nam</p>
        </section>

        <section>
          <h3>Thời gian phục vụ</h3>
          <p>Thứ Hai - Chủ Nhật</p>
          <p>08:00 - 22:00</p>
        </section>
      </div>

      <div className="footer__bottom">
        © {new Date().getFullYear()} Vy Food. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
