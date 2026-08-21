import { useEffect, useState } from "react";
import { deleteOrder, getOrders, updateOrder } from "../../api";

function OrderManager() {
  const [orders, setOrders] = useState([]);
  const loadOrders = () => getOrders().then((response) => setOrders(response.data));

  useEffect(() => { loadOrders(); }, []);

  const changeStatus = async (order, status) => {
    await updateOrder(order.id, { ...order, status });
    loadOrders();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa đơn hàng này?")) return;
    await deleteOrder(id);
    loadOrders();
  };

  return (
    <>
      <h1>Quản lý đơn hàng</h1>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Khách hàng</th><th>Điện thoại</th><th>Tổng tiền</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.name}</td><td>{order.phone}</td>
                <td>{Number(order.total).toLocaleString("vi-VN")} đ</td>
                <td>
                  <select value={order.status} onChange={(e) => changeStatus(order, e.target.value)}>
                    <option>Chờ xác nhận</option><option>Đang giao</option><option>Hoàn thành</option><option>Đã hủy</option>
                  </select>
                </td>
                <td><button onClick={() => handleDelete(order.id)}>Xóa</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default OrderManager;
