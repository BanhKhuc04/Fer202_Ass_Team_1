import { useEffect, useState } from "react";
import { deleteUser, getUsers, updateUser } from "../../api";

function CustomerManager() {
  const [users, setUsers] = useState([]);
  const loadUsers = () =>
    getUsers().then((response) =>
      setUsers(response.data.filter((user) => user.role === "customer"))
    );

  useEffect(() => { loadUsers(); }, []);

  const changeStatus = async (user) => {
    await updateUser(user.id, { ...user, active: !user.active });
    loadUsers();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa khách hàng này?")) return;
    await deleteUser(id);
    loadUsers();
  };

  return (
    <>
      <h1>Quản lý khách hàng</h1>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Họ tên</th><th>Email</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td><td>{user.email}</td>
                <td>{user.active ? "Hoạt động" : "Đã khóa"}</td>
                <td className="actions">
                  <button onClick={() => changeStatus(user)}>{user.active ? "Khóa" : "Mở"}</button>
                  <button onClick={() => handleDelete(user.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default CustomerManager;
