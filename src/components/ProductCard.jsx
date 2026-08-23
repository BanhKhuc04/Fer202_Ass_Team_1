import { useState } from "react";
import { Link } from "react-router-dom";
import { isInWishlist, toggleWishlist } from "../utils/wishlistStorage";
import "../css/ProductCard.css";

const getImage = (path = "") => {
  const fileName = path.split("/").pop();
  return new URL(`../images/products/${fileName}`, import.meta.url).href;
};

function ProductCard({ product, onAddToCart }) {
  const [liked, setLiked] = useState(isInWishlist(product.id));

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    setLiked((prev) => !prev);
  };

  return (
    <article className="product-card">
      <button
        type="button"
        className={liked ? "product-card__heart liked" : "product-card__heart"}
        onClick={handleToggleWishlist}
        aria-label="Thêm vào yêu thích"
      >
        {liked ? "♥" : "♡"}
      </button>
      <img src={getImage(product.img)} alt={product.title} />
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3>{product.title}</h3>
        <strong>{Number(product.price).toLocaleString("vi-VN")} đ</strong>
        <p className={product.quantity > 0 ? "product-card__stock" : "product-card__stock out"}>
          {product.quantity > 0 ? `Còn ${product.quantity} phần` : "Đã hết món"}
        </p>
        <div className="product-card__actions">
          <Link to={`/products/${product.id}`}>Chi tiết</Link>
          <button
            type="button"
            disabled={product.quantity <= 0}
            onClick={() => onAddToCart(product)}
          >
            {product.quantity > 0 ? "Thêm vào giỏ" : "Hết hàng"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
