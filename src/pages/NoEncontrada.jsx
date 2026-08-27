import { Link } from "react-router-dom";

export default function NoEncontrada() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <p className="font-titulo text-6xl text-mostaza">404</p>
      <h1 className="font-titulo text-2xl text-crema mt-4">
        Esa ruta no existe en la aplicación
      </h1>
      <p className="text-crema/70 mt-2">
        Revisa la dirección o vuelve al inicio para seguir navegando.
      </p>

      <Link
        to="/"
        className="inline-block mt-8 bg-mostaza text-fondo px-6 py-3 rounded-xl font-medium hover:bg-crema transition"
      >
        Ir al inicio
      </Link>
    </div>
  );
}
