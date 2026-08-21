import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addUser, getUsers } from "../../api";
import "../../css/Login.css";

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  // Controlled Form: dữ liệu đăng nhập được quản lý bằng state.
  const handleLogin = async (event) => {
    event.preventDefault();
    const response = await getUsers();
    const user = response.data.find(
      (item) => item.email === loginForm.email && item.password === loginForm.password
    );
    if (!user) return alert("Email hoặc mật khẩu không đúng.");
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate(user.role === "admin" ? "/admin" : "/");
  };

  // Uncontrolled Form: lấy dữ liệu đăng ký trực tiếp từ DOM bằng useRef.
  const handleRegister = async (event) => {
    event.preventDefault();
    await addUser({
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      role: "customer",
      active: true,
    });
    alert("Đăng ký thành công. Bạn có thể đăng nhập.");
    setMode("login");
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <Link to="/">← Trang chủ</Link>
        <h1>{mode === "login" ? "Đăng nhập" : "Đăng ký"}</h1>

        {mode === "login" ? (
          <form onSubmit={handleLogin}>
            <input type="email" required placeholder="Email" value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
            <input type="password" required placeholder="Mật khẩu" value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
            <button>Đăng nhập</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <input ref={nameRef} required placeholder="Họ và tên" />
            <input ref={emailRef} type="email" required placeholder="Email" />
            <input ref={passwordRef} type="password" required placeholder="Mật khẩu" />
            <button>Đăng ký</button>
          </form>
        )}

        <button className="link-button" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Chưa có tài khoản? Đăng ký" : "Đã có tài khoản? Đăng nhập"}
        </button>
      </div>
    </main>
  );
}

export default Login;
