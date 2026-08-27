// Aqui centralizo todas las peticiones a la API de JSONPlaceholder
// asi no repito el fetch en cada pagina

const URL_API = "https://jsonplaceholder.typicode.com";

// La API tiene 500 fotos en total, lo uso para calcular las paginas
export const TOTAL_FOTOS = 500;

// Trae la lista completa de usuarios (son 10)
export async function obtenerUsuarios() {
  const respuesta = await fetch(URL_API + "/users");

  if (!respuesta.ok) {
    throw new Error("No se pudo cargar la lista de usuarios");
  }

  const datos = await respuesta.json();
  return datos;
}

// Trae un solo usuario segun el id que venga por la URL
export async function obtenerUsuarioPorId(id) {
  const respuesta = await fetch(URL_API + "/users/" + id);

  if (!respuesta.ok) {
    throw new Error("El usuario numero " + id + " no existe");
  }

  const datos = await respuesta.json();
  return datos;
}

// Trae los albumes de un usuario, lo uso en la pagina de detalle
export async function obtenerAlbumesDeUsuario(id) {
  const respuesta = await fetch(URL_API + "/albums?userId=" + id);

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los albumes");
  }

  const datos = await respuesta.json();
  return datos;
}

// Trae las fotos por pagina usando _page y _limit
export async function obtenerFotos(pagina, limite) {
  const respuesta = await fetch(
    URL_API + "/photos?_page=" + pagina + "&_limit=" + limite
  );

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar las fotos");
  }

  const datos = await respuesta.json();
  return datos;
}
