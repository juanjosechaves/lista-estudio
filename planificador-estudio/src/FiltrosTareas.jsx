import { categorias } from './datos.js';

export default function FiltrosTareas({ filtros, alCambiar }) {
  return (
    <section className="filtros" aria-label="Filtros de tareas">
      <label>Buscar
        <input type="search" name="busqueda" placeholder="Ej. React"
          value={filtros.busqueda} onChange={alCambiar} />
      </label>
      <label>Estado
        <select name="estado" value={filtros.estado} onChange={alCambiar}>
          <option value="todas">Todas</option>
          <option value="pendientes">Pendientes</option>
          <option value="completadas">Completadas</option>
        </select>
      </label>
      <label>Filtrar por categoría
        <select name="categoria" value={filtros.categoria}
          onChange={alCambiar}>
          <option value="">Todas</option>
          {categorias.map(categoria =>
            <option key={categoria}>{categoria}</option>
          )}
        </select>
      </label>
    </section>
  );
}