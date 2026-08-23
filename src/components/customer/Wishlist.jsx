import { useEffect, useState } from "react";
import { getProducts } from "../../api";
import { getCart, saveCart } from "../../utils/cartStorage";
import { getWishlist } from "../../utils/wishlistStorage";
import ProductCard from "../ProductCard";
import Loading from "../Loading";
import "../../css/Home.css";

function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((response) => {
      const wishlistIds = getWishlist();
      setProducts(response.data.filter((product) => wishlistIds.includes(product.id)));
      setLoading(false);
    });
  }, []);

  const addToCart = (product) => {
    const cart = getCart();
    const oldItem = cart.find((item) => item.id === product.id);
    if (oldItem && oldItem.quantity >= product.quantity) {
      return alert(`Món này chỉ còn ${product.quantity} phần.`);
    }
    const newCart = oldItem
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...cart, { ...product, stock: product.quantity, quantity: 1 }];
    saveCart(newCart);
    alert("Đã thêm món ăn vào giỏ hàng.");
  };

  return (
    <main className="container" style={{ padding: "40px 0" }}>
      <h1>Món ăn yêu thích</h1>
      {loading && <Loading />}
      {!loading && products.length === 0 && (
        <p>Bạn chưa thêm món nào vào danh sách yêu thích.</p>
      )}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </main>
  );
}

export default Wishlist;
