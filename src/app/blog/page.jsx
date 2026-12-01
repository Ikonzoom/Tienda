import { publicaciones } from "../../data/blogData";

export default function Blog() {
  return (
    <div className="container-tienda page">
      <h1 className="page-title">Blog iKON</h1>
      <p className="page-sub">
        Consejos, promociones, novedades y guías para nuestros clientes.
      </p>

      <div className="blog-grid">
        {publicaciones.map((post) => (
          <article className="blog-card" key={post.id}>
            <span className={`badge ${obtenerColorCategoria(post.categoria)}`}>
              {post.categoria}
            </span>

            <h2>{post.titulo}</h2>

            <p className="blog-meta">
              Fecha: {post.fecha} · Autor: {post.autor}
            </p>

            <p>{post.descripcion}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const obtenerColorCategoria = (categoria) => {
  switch (categoria) {
    case "Consejos de Compra":
      return "bg-primary";

    case "Guías de Productos":
      return "bg-success";

    case "Promociones y Novedades":
      return "bg-warning text-dark";

    case "Sobre TiendaClick":
      return "bg-danger";

    default:
      return "bg-secondary";
  }
};
