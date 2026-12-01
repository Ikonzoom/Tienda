"use client";

import { useState } from "react";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const validarLogin = () => {
    const formatoCorreo = /\S+@\S+\.\S+/;

    if (correo === "") {
      setMensaje("Ingrese un correo electrónico.");
      return;
    }

    if (!formatoCorreo.test(correo)) {
      setMensaje("Ingrese un correo válido.");
      return;
    }

    if (password === "") {
      setMensaje("Ingrese una contraseña.");
      return;
    }

    if (password.length < 8) {
      setMensaje("La contraseña debe tener mínimo 8 caracteres.");
      return;
    }

    setMensaje("Inicio de sesión correcto.");
  };

  return (
    <div className="auth-wrap">
      <form
        className="auth-card"
        onSubmit={(event) => {
          event.preventDefault();
          validarLogin();
        }}
      >
        <h1>Iniciar Sesión</h1>

        <label className="auth-field">
          Correo electrónico
          <input
            id="correo"
            name="correo"
            type="email"
            autoComplete="email"
            value={correo}
            onChange={(event) => setCorreo(event.target.value)}
          />
        </label>

        <label className="auth-field">
          Contraseña
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        <button type="submit" className="btn-brand">
          Ingresar
        </button>

        {mensaje && <p className="form-message">{mensaje}</p>}
      </form>
    </div>
  );
}
