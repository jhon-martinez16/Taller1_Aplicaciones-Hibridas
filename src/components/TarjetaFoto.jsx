// Tarjeta para cada foto de la galeria
// Los datos (id, title, albumId) si vienen de JSONPlaceholder,
// pero la imagen la traigo de picsum porque los links de la API ya no cargan

export default function TarjetaFoto({ foto }) {
  const imagen = "https://picsum.photos/seed/" + foto.id + "/500/500";

  return (
    <article className="aparecer bg-superficie border border-borde rounded-2xl overflow-hidden group">
      <div className="overflow-hidden">
        <img
          src={imagen}
          alt={foto.title}
          loading="lazy"
          className="w-full h-44 object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-4">
        <span className="text-xs text-mostaza">
          Foto #{foto.id} · Álbum {foto.albumId}
        </span>
        {/* line-clamp no lo uso para no instalar plugins, corto el texto con css */}
        <h3 className="text-sm text-crema mt-1 h-10 overflow-hidden">
          {foto.title}
        </h3>
      </div>
    </article>
  );
}
