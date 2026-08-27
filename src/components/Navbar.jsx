import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  // Con esto abro y cierro el menu en celular
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Los enlaces los guardo en un arreglo para no repetir codigo
  const enlaces = [
    { texto: "Inicio", ruta: "/" },
    { texto: "Usuarios", ruta: "/users" },
    { texto: "Fotos", ruta: "/photos" },
  ];

  // Estilo del enlace segun si esta activo o no
  function estiloEnlace({ isActive }) {
    if (isActive) {
      return "block px-3 py-2 rounded-lg text-fondo bg-mostaza font-medium";
    }
    return "block px-3 py-2 rounded-lg text-crema hover:bg-borde transition";
  }

  return (
    <header className="bg-superficie border-b border-borde sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-mostaza text-fondo font-titulo font-bold flex items-center justify-center">
              JP
            </span>
            <span className="font-titulo text-lg text-crema">
              Explora<span className="text-agua">JSON</span>
            </span>
          </Link>

          {/* Menu para pantallas grandes */}
          <div className="hidden md:flex gap-2">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.ruta} to={enlace.ruta} className={estiloEnlace} end>
                {enlace.texto}
              </NavLink>
            ))}
          </div>

          {/* Boton hamburguesa, solo se ve en celular */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden text-crema border border-borde rounded-lg px-3 py-2"
          >
            {menuAbierto ? "Cerrar" : "Menú"}
          </button>
        </div>

        {/* Menu desplegable del celular */}
        {menuAbierto && (
          <div className="md:hidden mt-3 flex flex-col gap-1">
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.ruta}
                to={enlace.ruta}
                className={estiloEnlace}
                onClick={() => setMenuAbierto(false)}
                end
              >
                {enlace.texto}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
