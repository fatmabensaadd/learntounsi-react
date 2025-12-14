import { useState } from "react";
import CartModel from "../models/CartModel";

export const useCartViewModel = () => {
  const [, setRefresh] = useState(0);

  const refresh = () => setRefresh(v => v + 1);

  const addToCart = (item) => {
    CartModel.add(item);
    refresh();
  };

  const removeFromCart = (id) => {
    CartModel.remove(id);
    refresh();
  };

  return {
    cartItems: CartModel.getAll(),
    cartCount: CartModel.count(),
    totalPrice: CartModel.total(), 
    addToCart,
    removeFromCart,
  };
};
