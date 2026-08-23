// Giỏ hàng phải tách riêng theo từng người dùng, nếu không tài khoản này
// đăng nhập sẽ nhìn thấy giỏ hàng của tài khoản khác từng đăng nhập trước đó
// trên cùng trình duyệt.

const getCartKey = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  // Khách chưa đăng nhập dùng chung 1 giỏ hàng "guest".
  return currentUser?.email ? `cart_${currentUser.email}` : "cart_guest";
};

export const getCart = () => {
  return JSON.parse(localStorage.getItem(getCartKey()) || "[]");
};

export const saveCart = (cart) => {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
};

export const clearCart = () => {
  localStorage.removeItem(getCartKey());
};
