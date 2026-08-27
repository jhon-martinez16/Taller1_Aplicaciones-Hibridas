import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { obtenerUsuarioPorId, obtenerAlbumesDeUsuario } from "../services/api";
import Mensaje from "../components/Mensaje";

export default function DetalleUsuario() {
  // useParams me da el id que viene en la URL (/users/3 -> id = "3")
  const { id } = useParams();

  const [usuario, setUsuario] = useState(null);
  const [albumes, setAlbumes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function traerUsuario() {
      // Reinicio los estados por si cambio de usuario sin salir de la pagina
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerUsuarioPorId(id);
        setUsuario(datos);

        const susAlbumes = await obtenerAlbumesDeUsuario(id);
        setAlbumes(susAlbumes);
      } catch (problema) {
        setError(problema.message);
      }

      setCargando(false);
    }

    traerUsuario();
  }, [id]); // se vuelve a ejecutar cada vez que cambia el id

  if (cargando) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <Mensaje texto="Cargando perfil..." />
      </div>
    );
  }

  // Si el id no existe (por ejemplo /users/99) muestro el error
  if (error !== "") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <Mensaje texto={error} tipo="error" />
        <Link
          to="/users"
          className="inline-block mt-6 bg-mostaza text-fondo px-5 py-3 rounded-xl font-medium hover:bg-crema transition"
        >
          Volver a usuarios
        </Link>
      </div>
    );
  }

  // Armo los datos en un arreglo para pintarlos con map
  const datosDelUsuario = [
    { etiqueta: "Usuario", valor: "@" + usuario.username },
    { etiqueta: "Correo", valor: usuario.email },
    { etiqueta: "Teléfono", valor: usuario.phone },
    { etiqueta: "Sitio web", valor: usuario.website },
    { etiqueta: "Empresa", valor: usuario.company.name },
    { etiqueta: "Lema", valor: usuario.company.catchPhrase },
    {
      etiqueta: "Dirección",
      valor: usuario.address.street + ", " + usuario.address.suite,
    },
    {
      etiqueta: "Ciudad",
      valor: usuario.address.city + " (" + usuario.address.zipcode + ")",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 aparecer">
      <Link to="/users" className="text-agua text-sm hover:text-mostaza transition">
        ← Volver a usuarios
      </Link>

      {/* Encabezado del perfil */}
      <div className="bg-superficie border border-borde rounded-2xl p-6 sm:p-8 mt-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="w-20 h-20 rounded-2xl bg-mostaza text-fondo font-titulo text-3xl font-bold flex items-center justify-center">
            {usuario.name.charAt(0)}
          </span>
          <div>
            <p className="text-agua text-sm">Perfil #{usuario.id}</p>
            <h1 className="font-titulo text-3xl sm:text-4xl text-crema">
              {usuario.name}
            </h1>
          </div>
        </div>

        {/* Datos en dos columnas cuando la pantalla es grande */}
        <div className="grid gap-4 sm:grid-cols-2 mt-8">
          {datosDelUsuario.map((dato) => (
            <div key={dato.etiqueta} className="border-l-2 border-borde pl-3">
              <p className="text-xs text-crema/50">{dato.etiqueta}</p>
              <p className="text-crema break-words">{dato.valor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Albumes del usuario */}
      <div className="mt-8">
        <h2 className="font-titulo text-2xl text-crema mb-4">
          Álbumes de {usuario.name.split(" ")[0]}{" "}
          <span className="text-sm text-crema/50">({albumes.length})</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {albumes.map((album) => (
            <span
              key={album.id}
              className="bg-superficie border border-borde rounded-lg px-3 py-2 text-sm text-crema/80"
            >
              {album.title}
            </span>
          ))}
        </div>
      </div>

      {/* Navegacion rapida entre perfiles */}
      <div className="flex gap-3 mt-10">
        {Number(id) > 1 && (
          <Link
            to={"/users/" + (Number(id) - 1)}
            className="border border-borde px-4 py-2 rounded-lg text-crema hover:bg-superficie transition"
          >
            ← Perfil anterior
          </Link>
        )}
        {Number(id) < 10 && (
          <Link
            to={"/users/" + (Number(id) + 1)}
            className="border border-borde px-4 py-2 rounded-lg text-crema hover:bg-superficie transition"
          >
            Perfil siguiente →
          </Link>
        )}
      </div>
    </div>
  );
}
