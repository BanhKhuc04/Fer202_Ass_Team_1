import { useEffect, useState } from "react";
import { deleteReview, getProducts, getReviews, updateReview } from "../../api";
import StarRating from "../StarRating";

function ReviewManager() {
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);

  const loadData = () => {
    getReviews().then((response) => setReviews(response.data));
    getProducts().then((response) => setProducts(response.data));
  };

  useEffect(() => { loadData(); }, []);

  const productTitle = (productId) =>
    products.find((product) => product.id === productId)?.title || "(đã xóa)";

  const toggleApproved = async (review) => {
    await updateReview(review.id, { ...review, approved: !review.approved });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa đánh giá này?")) return;
    await deleteReview(id);
    loadData();
  };

  return (
    <>
      <h1>Quản lý đánh giá</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Món ăn</th><th>Người đánh giá</th><th>Sao</th>
              <th>Nội dung</th><th>Trạng thái</th><th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id}>
                <td>{productTitle(review.productId)}</td>
                <td>{review.userName}</td>
                <td><StarRating value={review.rating} size="sm" /></td>
                <td>{review.comment}</td>
                <td>{review.approved !== false ? "Đã duyệt" : "Đã ẩn"}</td>
                <td className="actions">
                  <button onClick={() => toggleApproved(review)}>
                    {review.approved !== false ? "Ẩn" : "Duyệt"}
                  </button>
                  <button onClick={() => handleDelete(review.id)}>Xóa</button>
                </td>
              </tr>
            ))}
            {reviews.length === 0 && (
              <tr><td colSpan="6">Chưa có đánh giá nào.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ReviewManager;
