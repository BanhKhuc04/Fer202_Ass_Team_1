import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addProduct, getProductById, updateProduct } from "../../api";

const emptyProduct = {
  title: "", category: "Món mặn", price: "", quantity: "", img: "", desc: "", status: 1,
};

function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(emptyProduct);

  useEffect(() => {
    if (id) getProductById(id).then((response) => setProduct(response.data));
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const numberFields = ["price", "quantity"];
    setProduct({
      ...product,
      [name]: numberFields.includes(name) ? Number(value) : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (id) await updateProduct(id, product);
    else await addProduct(product);
    navigate("/admin/products");
  };

  return (
    <>
      <h1>{id ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h1>
      <form className="form-card admin-form" onSubmit={handleSubmit}>
        <label>Tên món<input name="title" required value={product.title} onChange={handleChange} /></label>
        <label>Loại món<input name="category" required value={product.category} onChange={handleChange} /></label>
        <label>Giá<input name="price" type="number" min="0" required value={product.price} onChange={handleChange} /></label>
        <label>Số lượng trong kho
          <input
            name="quantity"
            type="number"
            min="0"
            required
            value={product.quantity}
            onChange={handleChange}
          />
        </label>
        <label>Đường dẫn ảnh<input name="img" placeholder="./src/images/products/ten-anh.jpg" value={product.img} onChange={handleChange} /></label>
        <label>Mô tả<textarea name="desc" value={product.desc} onChange={handleChange} /></label>
        <button type="submit">Lưu sản phẩm</button>
      </form>
    </>
  );
}

export default ProductForm;
