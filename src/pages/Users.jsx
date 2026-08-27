import { useState, useEffect } from "react";
import { obtenerUsuarios } from "../services/api";
import TarjetaUsuario from "../components/TarjetaUsuario";
import Mensaje from "../components/Mensaje";

export default function Users() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");


  // Cuando entra a la pagina, pido los usuarios una sola vez
  useEffect(() => {
    async function traerUsuarios() {
      try {
        const datos = await obtenerUsuarios();
        setUsuarios(datos);
      } catch (problema) {
        setError(problema.message);
      }
      setCargando(false);
    }

    traerUsuarios();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <p className="text-agua text-sm mb-1">Módulo 1</p>
        <h1 className="font-titulo text-3xl sm:text-4xl text-crema">Usuarios</h1>
        <p className="text-crema/70 text-sm mt-2">
          Datos traídos de /users. Entra a un perfil para ver la ruta dinámica.
        </p>
      </div>

      {cargando && <Mensaje texto="Cargando usuarios..." />}
      {error !== "" && <Mensaje texto={error} tipo="error" />}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {usuarios.map((usuario) => (
          <TarjetaUsuario key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </div>
  );
}
