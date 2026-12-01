"use client";

import { useEffect, useState } from "react";
import { useService } from "../../services/useService";
import { useCart } from "../../context/CartContext";
import {
  nombresAbarrotes,
  preciosAbarrotes,
  imagenesAbarrotes,
} from "../../data/catalogo";
import ProductCard from "../../components/ProductCard";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    async function loadProducts() {
      const data = await useService.getAllProducts();
      setProductos(data.slice(0, 10));
      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <div className="container-tienda page">
      <h1 className="page-title">Catálogo de Productos</h1>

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
    </div>
  );
}
