export const nombresAbarrotes = [
  "Arroz Costeño",
  "Aceite Primor",
  "Azúcar Rubia",
  "Leche Gloria",
  "Fideos Don Vittorio",
  "Atún Florida",
  "Galletas Soda",
  "Avena Quaker",
  "Café Altomayo",
  "Harina Blanca Flor",
];

export const preciosAbarrotes = [
  4.0,
  11.0,
  4.0,
  4.3,
  1.8,
  4.5,
  2.5,
  2.5,
  2.0,
  3.2,
];

export const imagenesAbarrotes = [
  "/images/productos/arroz-costeno.jpg",
  "/images/productos/aceite-primor.jpg",
  "/images/productos/azucar-rubia.jpg",
  "/images/productos/leche-gloria.jpg",
  "/images/productos/fideos-don-vittorio.jpg",
  "/images/productos/atun-florida.jpg",
  "/images/productos/galletas-soda.jpg",
  "/images/productos/avena-quaker.jpg",
  "/images/productos/cafe-altomayo.jpg",
  "/images/productos/harina-blanca-flor.jpg",
];

export function getProductoLocal(index) {
  return {
    nombre: nombresAbarrotes[index],
    precio: preciosAbarrotes[index],
    img: imagenesAbarrotes[index],
  };
}

export function formatPrecio(precio) {
  return `S/ ${Number(precio).toFixed(2)}`;
}
