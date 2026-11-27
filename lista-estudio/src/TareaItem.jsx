export default function TareaItem({ tarea, alCambiar, alEliminar }) {
  return (
    <li className="tarea">
      <label className={tarea.hecha ? "hecha" : undefined}>
        <input
          type="checkbox"
          checked={tarea.hecha}
          onChange={() => alCambiar(tarea.id)}
        />{" "}
        {tarea.texto}
      </label>
      <button
        type="button"
        aria-label={`Eliminar ${tarea.texto}`}
        onClick={() => alEliminar(tarea.id)}
      >
        Eliminar
      </button>
    </li>
  );
}
