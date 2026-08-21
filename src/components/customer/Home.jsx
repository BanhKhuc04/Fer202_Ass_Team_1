import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../../api";
import ProductCard from "../ProductCard";
import Loading from "../Loading";
import Pagination from "../Pagination";
import "../../css/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    getProducts()
      .then((response) => setProducts(response.data))
      .catch(() => setError("Không kết nối được json-server ở cổng 9999."));
  }, []);

  const categories = ["Tất cả", ...new Set(products.map((item) => item.category))];
  const filteredProducts = useMemo(
    () =>
      products.filter((item) => {
        const matchName = item.title.toLowerCase().includes(keyword.toLowerCase());
        const matchCategory = category === "Tất cả" || item.category === category;
        return item.status !== 0 && matchName && matchCategory;
      }),
    [products, keyword, category]
  );

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const oldItem = cart.find((item) => item.id === product.id);
    if (oldItem && oldItem.quantity >= product.quantity) {
      return alert(`Món này chỉ còn ${product.quantity} phần.`);
    }
    const newCart = oldItem
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...cart, { ...product, stock: product.quantity, quantity: 1 }];
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert("Đã thêm món ăn vào giỏ hàng.");
  };

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const firstIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = filteredProducts.slice(
    firstIndex,
    firstIndex + productsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [keyword, category]);

  return (
    <main>
      <section className="hero">
        <h1>Đặt món ngon cùng Vy Food</h1>
        <p>Chọn món nhanh, thao tác đơn giản và dễ theo dõi.</p>
      </section>

      <section className="container">
        <div className="filters">
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Tìm tên món ăn..."
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        {error && <p className="message message--error">{error}</p>}
        {!error && products.length === 0 && <Loading />}
        <div className="product-grid">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </section>
    </main>
  );
}

export default Home;
