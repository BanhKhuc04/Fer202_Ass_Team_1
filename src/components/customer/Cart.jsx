import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addOrder, getProducts, updateProduct } from "../../api";
import "../../css/Cart.css";

function Cart() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );
  const [customer, setCustomer] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    address: currentUser?.address || "",
  });

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const changeQuantity = (id, quantity) => {
    if (quantity < 1) return;
    const item = cart.find((product) => product.id === id);
    if (item?.stock && quantity > item.stock) {
      return alert(`Món này chỉ còn ${item.stock} phần.`);
    }
    saveCart(cart.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getProductImage = (path = "") => {
    const fileName = path.split("/").pop();
    return new URL(`../../images/products/${fileName}`, import.meta.url).href;
  };

  const handleOrder = async (event) => {
    event.preventDefault();
    if (cart.length === 0) return alert("Giỏ hàng đang trống.");
    if (!currentUser) {
      alert("Bạn cần đăng nhập trước khi đặt hàng.");
      return navigate("/login");
    }

    const productsResponse = await getProducts();
    const currentProducts = productsResponse.data;

    for (const cartItem of cart) {
      const product = currentProducts.find((item) => item.id === cartItem.id);
      if (!product || product.quantity < cartItem.quantity) {
        alert(`${cartItem.title} chỉ còn ${product?.quantity || 0} phần.`);
        return;
      }
    }

    // Trừ tồn kho trước khi lưu đơn hàng.
    await Promise.all(
      cart.map((cartItem) => {
        const product = currentProducts.find((item) => item.id === cartItem.id);
        return updateProduct(product.id, {
          ...product,
          quantity: product.quantity - cartItem.quantity,
        });
      })
    );

    await addOrder({
      ...customer,
      userId: currentUser.id,
      email: currentUser.email,
      items: cart.map(({ id, title, price, quantity, img }) => ({
        id, title, price, quantity, img,
      })),
      total,
      status: "Chờ xác nhận",
      createdAt: new Date().toISOString(),
    });
    localStorage.removeItem("cart");
    alert("Đặt hàng thành công.");
    navigate("/account?tab=orders");
  };

  return (
    <main className="container cart-page">
      <section>
        <h1>Giỏ hàng</h1>
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-item__product">
              <img src={getProductImage(item.img)} alt={item.title} />
              <span>{item.title}</span>
            </div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(event) => changeQuantity(item.id, Number(event.target.value))}
            />
            <strong>{(item.price * item.quantity).toLocaleString("vi-VN")} đ</strong>
            <button onClick={() => saveCart(cart.filter((x) => x.id !== item.id))}>
              Xóa
            </button>
          </div>
        ))}
        <h2>Tổng cộng: {total.toLocaleString("vi-VN")} đ</h2>
      </section>

      <form className="form-card" onSubmit={handleOrder}>
        <h2>Thông tin nhận hàng</h2>
        <input required placeholder="Họ và tên" value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
        <input required placeholder="Số điện thoại" value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} />
        <textarea required placeholder="Địa chỉ" value={customer.address}
          onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
        <button type="submit">Đặt hàng</button>
      </form>
    </main>
  );
}

export default Cart;
