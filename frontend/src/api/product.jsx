import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api/products";

export const fetchProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products/`);
    return response.data;  // Returns the list of products
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export const fetchCart = async (token) => {
  if (!token) {
    console.error("Error: No token found, user not authenticated");
    return [];
  }
  try {
    const response = await axios.get(`${API_BASE_URL}/cart/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("Fetched Cart Data:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart:", error.response?.data || error);
    return [];
  }
};

export const addToCart = async (productId, quantity, token) => {
  if (!token) {
    console.error("Error: No token found, user not authenticated");
    return;
  }

  try {
    const response = await axios.post(
      `${API_BASE_URL}/cart/add`,
      { product: productId, quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("Cart Added Successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error adding to cart:", error.response?.data || error);
    throw error;
  }
};

export const updateCart = async (cartItemId, quantity, token) => {
  return axios.patch(
    `${API_BASE_URL}/cart/update/${cartItemId}/`,
    { quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

export const removeFromCart = async (cartItemId, token) => {
  return axios.delete(`${API_BASE_URL}/cart/remove/${cartItemId}/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};