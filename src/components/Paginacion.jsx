// Componente de paginacion
// Recibe la pagina actual, el total de paginas y la funcion para cambiar

export default function Paginacion({ paginaActual, totalPaginas, cambiarPagina }) {
  const esPrimera = paginaActual === 1;
  const esUltima = paginaActual === totalPaginas;

  const estiloBoton =
    "px-4 py-2 rounded-lg border border-borde text-crema hover:bg-borde transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent";

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
      <button
        onClick={() => cambiarPagina(paginaActual - 1)}
        disabled={esPrimera}
        className={estiloBoton}
      >
        ← Anterior
      </button>

      <span className="px-4 py-2 rounded-lg bg-superficie border border-borde text-sm">
        Página <span className="text-mostaza font-medium">{paginaActual}</span> de{" "}
        {totalPaginas}
      </span>

      <button
        onClick={() => cambiarPagina(paginaActual + 1)}
        disabled={esUltima}
        className={estiloBoton}
      >
        Siguiente →
      </button>
    </div>
  );
}
