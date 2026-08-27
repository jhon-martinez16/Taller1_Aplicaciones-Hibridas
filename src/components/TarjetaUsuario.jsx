import { Link } from "react-router-dom";

// Esta tarjeta recibe un usuario por props y lo muestra

export default function TarjetaUsuario({ usuario }) {
  // Saco la primera letra del nombre para el circulito
  const inicial = usuario.name.charAt(0);

  return (
    <article className="aparecer bg-superficie border border-borde rounded-2xl p-5">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-12 h-12 rounded-xl bg-agua text-fondo font-titulo text-xl font-bold flex items-center justify-center">
          {inicial}
        </span>
        <div>
          <h3 className="font-titulo text-lg text-crema leading-tight">
            {usuario.name}
          </h3>
          <p className="text-sm text-agua">@{usuario.username}</p>
        </div>
      </div>

      <ul className="text-sm text-crema/80 space-y-1 mb-5">
        <li>Correo: {usuario.email}</li>
        <li>Teléfono: {usuario.phone}</li>
        <li>Ciudad: {usuario.address.city}</li>
        <li>Empresa: {usuario.company.name}</li>
      </ul>

      {/* Este enlace me lleva a la ruta dinamica /users/:id */}
      <Link
        to={"/users/" + usuario.id}
        className="inline-block bg-mostaza text-fondo font-medium px-4 py-2 rounded-lg hover:bg-crema transition"
      >
        Ver perfil
      </Link>
    </article>
  );
}
