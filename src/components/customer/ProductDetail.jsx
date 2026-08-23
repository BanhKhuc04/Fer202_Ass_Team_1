import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addReview, getProductById, getReviewsByProduct } from "../../api";
import Loading from "../Loading";
import StarRating from "../StarRating";
import "../../css/ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ rating: 0, comment: "" });
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  const loadReviews = () =>
    getReviewsByProduct(id).then((response) =>
      setReviews(response.data.filter((review) => review.approved !== false))
    );

  useEffect(() => {
    getProductById(id).then((response) => setProduct(response.data));
    loadReviews();
    setForm({ rating: 0, comment: "" });
    setSubmitted(false);
  }, [id]);

  if (!product) return <Loading />;
  const image = new URL(
    `../../images/products/${product.img.split("/").pop()}`,
    import.meta.url
  ).href;

  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length
    : 0;

  const handleSubmitReview = async (event) => {
    event.preventDefault();
    if (!currentUser) {
      setFormError("Bạn cần đăng nhập để gửi đánh giá.");
      return;
    }
    if (form.rating < 1) {
      setFormError("Vui lòng chọn số sao đánh giá.");
      return;
    }
    if (form.comment.trim().length < 5) {
      setFormError("Nội dung đánh giá cần ít nhất 5 ký tự.");
      return;
    }
    setFormError("");

    await addReview({
      productId: Number(id),
      userId: currentUser.id,
      userName: currentUser.name?.trim() || "Khách hàng",
      rating: form.rating,
      comment: form.comment.trim(),
      approved: true,
      createdAt: new Date().toISOString(),
    });

    setForm({ rating: 0, comment: "" });
    setSubmitted(true);
    loadReviews();
  };

  return (
    <main className="container detail">
      <div className="detail__main">
        <img src={image} alt={product.title} />
        <div>
          <p>{product.category}</p>
          <h1>{product.title}</h1>
          <div className="detail__rating">
            <StarRating value={averageRating} />
            <span>
              {reviews.length
                ? `${averageRating.toFixed(1)} / 5 (${reviews.length} đánh giá)`
                : "Chưa có đánh giá"}
            </span>
          </div>
          <h2>{Number(product.price).toLocaleString("vi-VN")} đ</h2>
          <p>{product.desc}</p>
          <Link className="button" to="/">Quay về trang chủ</Link>
        </div>
      </div>

      <section className="detail__reviews">
        <h2>Đánh giá từ khách hàng</h2>

        {reviews.length === 0 && <p>Chưa có đánh giá nào cho món này.</p>}
        <div className="review-list">
          {reviews.map((review) => (
            <div className="review-item" key={review.id}>
              <div className="review-item__head">
                <strong>{review.userName}</strong>
                <StarRating value={review.rating} size="sm" />
              </div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>

        <form className="form-card review-form" onSubmit={handleSubmitReview}>
          <h3>Viết đánh giá của bạn</h3>
          <StarRating
            value={form.rating}
            onChange={(rating) => setForm({ ...form, rating })}
            size="lg"
          />
          <textarea
            placeholder="Chia sẻ cảm nhận của bạn về món ăn..."
            value={form.comment}
            onChange={(event) => setForm({ ...form, comment: event.target.value })}
          />
          {formError && <p className="message message--error">{formError}</p>}
          {submitted && <p className="message message--success">Cảm ơn bạn đã đánh giá!</p>}
          <button type="submit">Gửi đánh giá</button>
        </form>
      </section>
    </main>
  );
}

export default ProductDetail;
