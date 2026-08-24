import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "http://localhost:9999",
  headers: {
    "Content-Type": "application/json",
  },
});

// Product API: GET, POST, PUT, DELETE
export const getProducts = () => api.get("/products");
export const getProductById = (id) => api.get(`/products/${id}`);
export const addProduct = (product) => api.post("/products", product);
export const updateProduct = (id, product) => api.put(`/products/${id}`, product);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

// User API
export const getUsers = () => api.get("/users");
export const getUserById = (id) => api.get(`/users/${id}`);
export const addUser = (user) => api.post("/users", user);
export const updateUser = (id, user) => api.put(`/users/${id}`, user);
export const deleteUser = (id) => api.delete(`/users/${id}`);

// Order API
export const getOrders = () => api.get("/orders");
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const getOrdersByUser = (userId) =>
  api.get("/orders", { params: { userId } });
export const addOrder = (order) => api.post("/orders", order);
export const updateOrder = (id, order) => api.put(`/orders/${id}`, order);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);

// Review API
export const getReviews = () => api.get("/reviews");
export const getReviewsByProduct = (productId) =>
  api.get("/reviews", { params: { productId } });
export const addReview = (review) => api.post("/reviews", review);
export const updateReview = (id, review) => api.put(`/reviews/${id}`, review);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);

export default api;
