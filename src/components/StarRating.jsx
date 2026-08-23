import "../css/StarRating.css";

// value: số sao (có thể lẻ như 4.3 khi chỉ hiển thị)
// onChange: nếu có thì component ở chế độ chọn sao (dùng trong form đánh giá)
function StarRating({ value = 0, onChange, size = "md" }) {
  const stars = [1, 2, 3, 4, 5];
  const readOnly = !onChange;

  return (
    <div className={`star-rating star-rating--${size} ${readOnly ? "star-rating--readonly" : ""}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={star <= Math.round(value) ? "star star--filled" : "star"}
          onClick={onChange ? () => onChange(star) : undefined}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
