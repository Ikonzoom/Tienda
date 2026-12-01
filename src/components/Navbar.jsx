"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const cantidad = cart.reduce((total, item) => total + item.cantidad, 0);

  return (
    <header className="site-header">
      <div className="container-tienda">
        <nav className="site-nav">
          <Link href="/" className="brand">
            Tienda iKON
          </Link>

          <ul className="nav-links">
            <li>
              <Link className="nav-item-link" href="/">
                Inicio
              </Link>
            </li>
            <li>
              <Link className="nav-item-link" href="/productos">
                Productos
              </Link>
            </li>
            <li>
              <Link className="nav-item-link" href="/blog">
                Blog
              </Link>
            </li>
            <li>
              <Link className="nav-item-link" href="/login">
                Login
              </Link>
            </li>
            <li>
              <Link className="nav-item-link" href="/carrito">
                Carrito
                {cantidad > 0 && <span className="cart-count">{cantidad}</span>}
              </Link>
            </li>
            <li>
              <Link className="nav-item-link" href="/cliente">
                Cliente
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
