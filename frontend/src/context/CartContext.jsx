import React, { createContext, useState, useEffect } from "react";
import { fetchCart, addToCart, updateCart, removeFromCart } from "../api/product";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      fetchCart(token)
        .then((res) => setCart(res.data))
        .catch((err) => console.error(err));
    }
  }, [token]);

  const addItem = async (productId, quantity) => {
    const res = await addToCart(productId, quantity, token);
    setCart([...cart, res.data]);
  };

  const updateItem = async (cartItemId, quantity) => {
    const res = await updateCart(cartItemId, quantity, token);
    setCart(cart.map((item) => (item.id === cartItemId ? res.data : item)));
  };

  const removeItem = async (cartItemId) => {
    await removeFromCart(cartItemId, token);
    setCart(cart.filter((item) => item.id !== cartItemId));
  };

  return (
    <CartContext.Provider value={{ cart, addItem, updateItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};
