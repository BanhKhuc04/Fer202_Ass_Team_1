// Danh sách yêu thích tách riêng theo từng người dùng, giống cartStorage.js.

const getWishlistKey = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  return currentUser?.email ? `wishlist_${currentUser.email}` : "wishlist_guest";
};

export const getWishlist = () => {
  return JSON.parse(localStorage.getItem(getWishlistKey()) || "[]");
};

export const isInWishlist = (productId) => {
  return getWishlist().some((id) => id === productId);
};

export const toggleWishlist = (productId) => {
  const wishlist = getWishlist();
  const newWishlist = wishlist.includes(productId)
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];
  localStorage.setItem(getWishlistKey(), JSON.stringify(newWishlist));
  return newWishlist;
};
