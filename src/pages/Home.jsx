import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Portada */}
      <section className="py-16 sm:py-24">
        <p className="text-agua text-sm mb-3">Taller de navegación · React Router</p>

        <h1 className="font-titulo text-4xl sm:text-6xl text-crema leading-tight">
          Una app para recorrer los datos de{" "}
          <span className="text-mostaza">JSONPlaceholder</span>
        </h1>

        <p className="text-crema/80 mt-5 max-w-2xl">
          Esta aplicación consume la API pública de JSONPlaceholder y muestra dos
          módulos: usuarios y fotos. Cada sección tiene su propia ruta, las fotos
          están paginadas y cada usuario tiene una página propia que se arma con el
          id que viaja en la URL.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <Link
            to="/users"
            className="bg-mostaza text-fondo font-medium px-6 py-3 rounded-xl hover:bg-crema transition"
          >
            Ver usuarios
          </Link>
          <Link
            to="/photos"
            className="border border-borde text-crema px-6 py-3 rounded-xl hover:bg-superficie transition"
          >
            Ver galería
          </Link>
        </div>
      </section>


    </div>
  );
}
