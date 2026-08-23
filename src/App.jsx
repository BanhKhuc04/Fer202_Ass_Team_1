import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./components/customer/Home";
import Wishlist from "./components/customer/Wishlist";
import ProductDetail from "./components/customer/ProductDetail";
import Cart from "./components/customer/Cart";
import Login from "./components/customer/Login";
import Account from "./components/customer/Account";
import OrderDetail from "./components/customer/OrderDetail";
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./components/admin/Dashboard";
import ProductManager from "./components/admin/ProductManager";
import ProductForm from "./components/admin/ProductForm";
import CustomerManager from "./components/admin/CustomerManager";
import OrderManager from "./components/admin/OrderManager";
import ReviewManager from "./components/admin/ReviewManager";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/*"
        element={
          <>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/account" element={<Account />} />
              <Route path="/orders/:id" element={<OrderDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
          </>
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductManager />} />
          <Route path="products/add" element={<ProductForm />} />
          <Route path="products/edit/:id" element={<ProductForm />} />
          <Route path="customers" element={<CustomerManager />} />
          <Route path="orders" element={<OrderManager />} />
          <Route path="reviews" element={<ReviewManager />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
