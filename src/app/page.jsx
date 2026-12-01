"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useService } from "../services/useService";
import { useCart } from "../context/CartContext";
import {
  nombresAbarrotes,
  preciosAbarrotes,
  imagenesAbarrotes,
} from "../data/catalogo";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    async function loadProducts() {
      const data = await useService.getAllProducts();
      setProductos(data.slice(0, 4));
      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container-tienda">
          <h1>Bienvenido a Tienda iKON</h1>
          <p>Tu tienda virtual de confianza.</p>
        </div>
      </section>

      <section className="container-tienda home-products">
        <div className="section-head">
          <h2>Productos</h2>
          <Link href="/productos" className="section-link">
            Ver todos
          </Link>
        </div>

        {loading ? (
          <p className="page-loading">Cargando productos...</p>
        ) : (
          <div className="product-grid">
            {productos.map((producto, index) => (
              <ProductCard
                key={producto.id}
                id={producto.id}
                nombre={nombresAbarrotes[index]}
                precio={preciosAbarrotes[index]}
                img={imagenesAbarrotes[index]}
                onAdd={() =>
                  addToCart({
                    id: producto.id,
                    nombre: nombresAbarrotes[index],
                    precio: preciosAbarrotes[index],
                    img: imagenesAbarrotes[index],
                  })
                }
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
