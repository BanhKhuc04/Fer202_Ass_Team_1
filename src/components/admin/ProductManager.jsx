import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../../api";
import Pagination from "../Pagination";

function ProductManager() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
  const loadProducts = () => getProducts().then((response) => setProducts(response.data));

  useEffect(() => { loadProducts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) return;
    await deleteProduct(id);
    loadProducts();
  };

  const totalPages = Math.ceil(products.length / productsPerPage);
  const firstIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = products.slice(firstIndex, firstIndex + productsPerPage);

  return (
    <>
      <div className="admin__heading">
        <h1>Quản lý sản phẩm</h1>
        <Link className="button" to="/admin/products/add">Thêm sản phẩm</Link>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Tên món</th><th>Loại</th><th>Giá</th><th>Tồn kho</th><th>Thao tác</th></tr></thead>
          <tbody>
            {displayedProducts.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td><td>{item.title}</td><td>{item.category}</td>
                <td>{Number(item.price).toLocaleString("vi-VN")} đ</td>
                <td>{item.quantity}</td>
                <td className="actions">
                  <Link to={`/admin/products/edit/${item.id}`}>Sửa</Link>
                  <button onClick={() => handleDelete(item.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
}

export default ProductManager;
