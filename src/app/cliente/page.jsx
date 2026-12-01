"use client";

import { useEffect, useState } from "react";
import Avatar from "../../components/Avatar";

const clientes = [
  {
    nombre: "María López",
    correo: "maria@gmail.com",
    compras: 15,
    activa: true,
  },
  {
    nombre: "Carlos Pérez",
    correo: "carlos@gmail.com",
    compras: 10,
    activa: true,
  },
  {
    nombre: "Ana Torres",
    correo: "ana@gmail.com",
    compras: 8,
    activa: true,
  },
  {
    nombre: "Valeria Esparza",
    correo: "valeria@gmail.com",
    compras: 12,
    activa: true,
  },
  {
    nombre: "Sofía Ramírez",
    correo: "sofia@gmail.com",
    compras: 6,
    activa: false,
  },
];

export default function Cliente() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <div className="container-tienda page">
        <p className="page-loading">Cargando usuarios...</p>
      </div>
    );
  }

  return (
    <div className="container-tienda page">
      <h1 className="page-title">Usuarios Registrados</h1>

      <div className="client-grid">
        {clientes.map((cliente) => (
          <div className="client-card" key={cliente.correo}>
            <Avatar />
            <h3>{cliente.nombre}</h3>
            <p className="client-mail">{cliente.correo}</p>
            <p className="client-meta">
              Compras realizadas: {cliente.compras}
            </p>
            <span
              className={`status ${cliente.activa ? "status-on" : "status-off"}`}
            >
              {cliente.activa ? "Activa" : "Inactiva"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
