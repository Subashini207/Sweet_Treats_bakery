// context/CartContext.js
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = typeof window !== "undefined" && localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const prevItem = prev[item.name];
      const nextQty = (prevItem?.quantity || 0) + qty;
      return { ...prev, [item.name]: { ...item, quantity: nextQty } };
    });
  };

  const updateQuantity = (name, qty) => {
    setCart((prev) => {
      if (!prev[name]) return prev;
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: { ...prev[name], quantity: qty } };
    });
  };

  const clearCart = () => setCart({});

  const totalItems = Object.values(cart).reduce((s, it) => s + it.quantity, 0);
  const subtotal = Object.values(cart).reduce(
    (s, it) => s + parseFloat(String(it.price).replace("$", "")) * it.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
