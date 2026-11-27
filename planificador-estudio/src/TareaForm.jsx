import { categorias, prioridades } from "./datos.js";

export default function TareaForm({
  borrador,
  editando,
  alCambiar,
  alGuardar,
  alCancelar,
}) {
  return (
    <form className="editor" onSubmit={alGuardar}>
      <h2>{editando ? "Editar tarea" : "Nueva tarea"}</h2>
      <label>
        Título
        <input
          name="texto"
          value={borrador.texto}
          onChange={alCambiar}
          required
          maxLength={80}
        />
      </label>
      <label>
        Categoría
        <select
          name="categoria"
          value={borrador.categoria}
          onChange={alCambiar}
        >
          {categorias.map((categoria) => (
            <option key={categoria}>{categoria}</option>
          ))}
        </select>
      </label>
      <label>
        Prioridad
        <select
          name="prioridad"
          value={borrador.prioridad}
          onChange={alCambiar}
        >
          {prioridades.map((prioridad) => (
            <option key={prioridad}>{prioridad}</option>
          ))}
        </select>
      </label>
      <div className="acciones">
        <button type="submit">
          {editando ? "Guardar cambios" : "Agregar"}
        </button>
        {editando && (
          <button type="button" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
