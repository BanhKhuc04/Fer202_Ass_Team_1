# Vy Food - React cơ bản

Dự án được viết lại theo kiến thức React cơ bản: component, props, state, hook,
React Router, Axios, controlled/uncontrolled form và json-server.

## 1. Cấu trúc thư mục

```text
VyFood-main/
├── src/
│   ├── components/
│   │   ├── admin/                 # Các màn hình dành cho quản trị viên
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ProductManager.jsx
│   │   │   ├── ProductForm.jsx
│   │   │   ├── CustomerManager.jsx
│   │   │   └── OrderManager.jsx
│   │   ├── customer/              # Các màn hình dành cho khách hàng
│   │   │   ├── Home.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Login.jsx
│   │   ├── Header.jsx             # Component dùng chung
│   │   ├── Loading.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── css/                       # Mỗi component có file CSS riêng
│   ├── images/                    # Toàn bộ ảnh của dự án
│   ├── api.js                     # Nơi tập trung các hàm Axios
│   ├── App.jsx                    # Khai báo toàn bộ đường dẫn
│   ├── database.json              # Database của json-server
│   └── index.jsx                  # Điểm bắt đầu của React
├── legacy/                        # Code HTML/JS cũ, chỉ giữ để đối chiếu
├── index.html
├── package.json
└── vite.config.js
```

## 2. Cài đặt và chạy

Mở terminal tại thư mục dự án rồi chạy:

```bash
npm install
npm start
```

Lệnh `npm start` mở cùng lúc:

- React: `http://localhost:3000`
- REST API: `http://localhost:9999`

Nếu muốn chạy riêng từng bên, dùng hai terminal:

```bash
npm run server
npm run dev
```

Tài khoản có sẵn:

- Admin: `admin@gmail.com` / `123456`
- Khách hàng: `customer@gmail.com` / `123456`

## 3. Những kiến thức được áp dụng

### SPA và MPA

- SPA chỉ tải một trang HTML, React thay nội dung khi URL thay đổi. Điều hướng
  nhanh, trải nghiệm mượt nhưng SEO ban đầu khó hơn.
- MPA tải một trang HTML mới sau mỗi lần chuyển trang. SEO và cấu trúc từng trang
  thuận lợi hơn nhưng thường phải tải lại và trải nghiệm kém liền mạch hơn.
- Dự án này là SPA. `Link` đổi đường dẫn mà không reload toàn bộ trang.

### React Router

- `BrowserRouter` nằm trong `index.jsx`, bao bọc ứng dụng.
- `Routes` và `Route` nằm trong `App.jsx`, khai báo từng URL.
- `Link` nằm trong `Header.jsx` và các trang danh sách.
- `Navigate` chuyển người dùng khi URL sai hoặc chưa đủ quyền.
- `useParams()` lấy `id` từ URL tại `ProductDetail.jsx` và `ProductForm.jsx`.
- `useNavigate()` điều hướng sau khi đăng nhập, đặt hàng hoặc lưu sản phẩm.
- `Outlet` là vị trí hiển thị trang con trong khu vực admin.

### Hook và ES6

- `useState`: quản lý sản phẩm, form, giỏ hàng và bộ lọc.
- `useEffect`: gọi API khi component được hiển thị.
- `useMemo`: tính danh sách sản phẩm sau khi tìm kiếm/lọc.
- `useRef`: đọc input của uncontrolled form đăng ký.
- ES6 được dùng gồm `import/export`, arrow function, destructuring, spread
  operator, `map`, `filter`, `find`, `reduce`, template string và `async/await`.

### Axios và REST API

`src/api.js` tạo một Axios instance có `baseURL` là
`http://localhost:9999`. Component không viết URL lặp lại mà gọi các hàm:

- GET: lấy danh sách hoặc chi tiết.
- POST: thêm sản phẩm, người dùng, đơn hàng.
- PUT: sửa toàn bộ một bản ghi.
- DELETE: xóa bản ghi.

### Form

- Form đăng nhập và form sản phẩm là controlled form: `value` lấy từ state,
  `onChange` cập nhật state. Cách này dễ validate và xử lý dữ liệu.
- Form đăng ký là uncontrolled form: dùng `useRef` để đọc DOM khi submit.
  Ít code hơn nhưng khó validate theo thời gian thực.

## 4. Thứ tự nên học code

1. Đọc `index.jsx` để hiểu React bắt đầu từ đâu.
2. Đọc `App.jsx` để hiểu routing.
3. Đọc `api.js` để hiểu Axios và REST.
4. Đọc `Home.jsx` cùng `ProductCard.jsx` để hiểu state, effect, props.
5. Đọc `ProductDetail.jsx` để hiểu `useParams`.
6. Đọc `Login.jsx` để so sánh hai loại form.
7. Đọc nhóm `admin` để thấy CRUD GET/POST/PUT/DELETE hoàn chỉnh.

> Ảnh sản phẩm mới phải được chép vào `src/images/products`. Trong form admin,
> lưu đường dẫn dạng `./src/images/products/ten-anh.jpg`.
