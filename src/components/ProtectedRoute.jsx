import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  return user?.role === "admin" ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
