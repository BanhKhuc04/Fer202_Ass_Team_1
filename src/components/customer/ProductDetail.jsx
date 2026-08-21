import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../../api";
import Loading from "../Loading";
import "../../css/ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then((response) => setProduct(response.data));
  }, [id]);

  if (!product) return <Loading />;
  const image = new URL(
    `../../images/products/${product.img.split("/").pop()}`,
    import.meta.url
  ).href;

  return (
    <main className="container detail">
      <img src={image} alt={product.title} />
      <div>
        <p>{product.category}</p>
        <h1>{product.title}</h1>
        <h2>{Number(product.price).toLocaleString("vi-VN")} đ</h2>
        <p>{product.desc}</p>
        <Link className="button" to="/">Quay về trang chủ</Link>
      </div>
    </main>
  );
}

export default ProductDetail;
