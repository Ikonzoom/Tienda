"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useService } from "../../../services/useService";
import { useCart } from "../../../context/CartContext";
import { getProductoLocal, formatPrecio } from "../../../data/catalogo";

export default function DetalleProducto() {
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const { addToCart } = useCart();

  const { nombre, precio, img } = getProductoLocal(Number(id) - 1);

  useEffect(() => {
    async function cargarProducto() {
      const data = await useService.getProductById(id);
      setProducto(data);
    }

    cargarProducto();
  }, [id]);

  const agregarCarrito = () => {
    addToCart({
      id: producto.id,
      nombre,
      precio,
      img,
    });

    setMensaje("Producto agregado al carrito");
  };

  if (!producto) {
    return (
      <div className="container-tienda page">
        <p className="page-loading">Cargando producto...</p>
      </div>
    );
  }

  return (
    <div className="container-tienda page">
      <Link href="/productos" className="back-link">
        ← Volver a productos
      </Link>

      <div className="detail-grid">
        <div className="detail-media">
          <img src={img} alt={nombre} />
        </div>

        <div className="detail-info">
          <span className="detail-cat">Abarrotes</span>

          <h1>{nombre}</h1>

          <p className="detail-price">{formatPrecio(precio)}</p>

          <p className="detail-desc">
            Producto disponible para compra en TiendaClick.
          </p>

          <ul className="detail-meta">
            <li>Stock: 20 unidades</li>
            <li>Categoría: Abarrotes</li>
          </ul>

          <button className="btn-brand" onClick={agregarCarrito}>
            Agregar al carrito
          </button>

          {mensaje && <p className="detail-mensaje">{mensaje}</p>}
        </div>
      </div>
    </div>
  );
}
