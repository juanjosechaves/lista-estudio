export const categorias = ['Clase', 'Práctica', 'Proyecto'];
export const prioridades = ['Baja', 'Media', 'Alta'];
export const clave = 'planificador-estudio-v1';

const iniciales = [
  { id: '1', texto: 'Repasar React', hecha: false,
    categoria: 'Clase', prioridad: 'Alta' },
  { id: '2', texto: 'Entregar maqueta', hecha: true,
    categoria: 'Proyecto', prioridad: 'Media' },
];

export function leerTareas() {
  try {
    const valor = localStorage.getItem(clave);
    if (valor === null) return iniciales;

    const datos = JSON.parse(valor);
    const validas = Array.isArray(datos) && datos.every(tarea =>
      typeof tarea?.id === 'string' && tarea.id.length > 0 &&
      typeof tarea.texto === 'string' && tarea.texto.trim().length > 0 &&
      tarea.texto.length <= 80 && typeof tarea.hecha === 'boolean' &&
      categorias.includes(tarea.categoria) &&
      prioridades.includes(tarea.prioridad)
    );
    if (!validas) return iniciales;

    const ids = new Set(datos.map(tarea => tarea.id));
    return ids.size === datos.length ? datos : iniciales;
  } catch {
    return iniciales;
  }
}