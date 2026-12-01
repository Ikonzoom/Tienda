"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { imagenesAbarrotes } from "../data/catalogo";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    try {
      const carritoGuardado = localStorage.getItem("cart");
      if (carritoGuardado) {
        const items = JSON.parse(carritoGuardado);
        if (Array.isArray(items)) {
          setCart(
            items.map((item) => ({
              ...item,
              img: imagenesAbarrotes[item.id - 1] ?? item.img,
            }))
          );
        }
      }
    } catch (error) {
      console.error("No se pudo leer el carrito", error);
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (cargado) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, cargado]);

  const addToCart = (producto) => {
    setCart((prev) => {
      const existe = prev.find((item) => item.id === producto.id);

      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          ...producto,
          cantidad: 1,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
