"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { formatPrecio } from "../../data/catalogo";

export default function Carrito() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (acumulado, item) => acumulado + item.precio * item.cantidad,
    0
  );

  return (
    <div className="container-tienda page">
      <h1 className="page-title">Carrito de Compras</h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p>No hay productos agregados.</p>
          <Link href="/productos" className="btn-brand">
            Ver productos
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-row">
                {item.img ? (
                  <img
                    className="cart-thumb"
                    src={item.img}
                    alt={item.nombre}
                  />
                ) : (
                  <span className="cart-thumb" />
                )}

                <div className="cart-info">
                  <span className="cart-name">{item.nombre}</span>
                  <span className="cart-price">
                    {formatPrecio(item.precio)}
                  </span>
                </div>

                <span className="cart-qty">Cantidad: {item.cantidad}</span>

                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => removeFromCart(item.id)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>Total</span>
            <strong>{formatPrecio(total)}</strong>
          </div>
        </>
      )}
    </div>
  );
}
