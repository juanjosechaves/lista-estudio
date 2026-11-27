export default function TareaItem({
  tarea, alCambiar, alEliminar, alEditar,
}) {
  return (
    <li className="tarea">
      <div>
        <label className={tarea.hecha ? 'hecha' : undefined}>
          <input type="checkbox" checked={tarea.hecha}
            onChange={() => alCambiar(tarea.id)} />
          {' '}{tarea.texto}
        </label>
        <small className="meta">{tarea.categoria} · {tarea.prioridad}</small>
      </div>
      <div className="acciones">
        <button type="button" aria-label={`Editar ${tarea.texto}`}
          onClick={() => alEditar(tarea)}>
          Editar
        </button>
        <button type="button" aria-label={`Eliminar ${tarea.texto}`}
          onClick={() => alEliminar(tarea.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}