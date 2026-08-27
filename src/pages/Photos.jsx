import { useState, useEffect } from "react";
import { obtenerFotos, TOTAL_FOTOS } from "../services/api";
import TarjetaFoto from "../components/TarjetaFoto";
import Paginacion from "../components/Paginacion";
import Mensaje from "../components/Mensaje";

// Cuantas fotos muestro por pagina
const FOTOS_POR_PAGINA = 12;

export default function Photos() {
  const [fotos, setFotos] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // 500 fotos entre 12 me da 42 paginas (redondeando hacia arriba)
  const totalPaginas = Math.ceil(TOTAL_FOTOS / FOTOS_POR_PAGINA);

  useEffect(() => {
    async function traerFotos() {
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerFotos(pagina, FOTOS_POR_PAGINA);
        setFotos(datos);
      } catch (problema) {
        setError(problema.message);
      }

      setCargando(false);
    }

    traerFotos();
  }, [pagina]); // cada vez que cambio de pagina pido las fotos otra vez

  // Esta funcion se la paso al componente Paginacion
  function cambiarPagina(nuevaPagina) {
    setPagina(nuevaPagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <p className="text-agua text-sm mb-1">Módulo 2</p>
        <h1 className="font-titulo text-3xl sm:text-4xl text-crema">Galería</h1>
        <p className="text-crema/70 text-sm mt-2">
          Se piden {FOTOS_POR_PAGINA} fotos por página con los parámetros _page y
          _limit de la API.
        </p>
      </div>

      {cargando && <Mensaje texto="Cargando fotos..." />}
      {error !== "" && <Mensaje texto={error} tipo="error" />}

      {/* La galeria va de 1 a 4 columnas segun la pantalla */}
      {!cargando && error === "" && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {fotos.map((foto) => (
            <TarjetaFoto key={foto.id} foto={foto} />
          ))}
        </div>
      )}

      <Paginacion
        paginaActual={pagina}
        totalPaginas={totalPaginas}
        cambiarPagina={cambiarPagina}
      />
    </div>
  );
}
