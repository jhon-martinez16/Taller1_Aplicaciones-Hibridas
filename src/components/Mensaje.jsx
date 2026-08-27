// Componente pequeño que uso para mostrar "Cargando..." o un error
// Recibe por props el texto y el tipo

export default function Mensaje({ texto, tipo }) {
  let estilo = "border-borde text-crema/80";

  if (tipo === "error") {
    estilo = "border-mostaza text-mostaza";
  }

  return (
    <div className={"border rounded-xl px-4 py-6 text-center " + estilo}>
      {texto}
    </div>
  );
}
