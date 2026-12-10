const API_URL = import.meta.env.VITE_API_URL;
export async function obtenerCursos() {
  const respuesta = await fetch(`${API_URL}/cursos`);
  if (!respuesta.ok) throw new Error('No se pudieron cargar los cursos');
  return respuesta.json();
}