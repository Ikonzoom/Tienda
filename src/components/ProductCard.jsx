import Link from "next/link";
import { formatPrecio } from "../data/catalogo";

export default function ProductCard({ id, nombre, precio, img, onAdd }) {
  const href = `/detalle-producto/${id}`;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link href={href} aria-label={nombre}>
          <img src={img} alt={nombre} loading="lazy" />
        </Link>

        {onAdd && (
          <button
            type="button"
            className="add-btn"
            aria-label={`Agregar ${nombre} al carrito`}
            onClick={() => onAdd()}
          >
            +
          </button>
        )}
      </div>

      <Link href={href} className="product-info">
        <span className="product-name">{nombre}</span>
        <span className="product-price">{formatPrecio(precio)}</span>
      </Link>
    </article>
  );
}
