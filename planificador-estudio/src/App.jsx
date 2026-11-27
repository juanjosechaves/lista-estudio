import { useEffect, useState } from "react";
import { clave, leerTareas } from "./datos.js";
import FiltrosTareas from "./FiltrosTareas.jsx";
import TareaForm from "./TareaForm.jsx";
import TareaItem from "./TareaItem.jsx";

const borradorInicial = { texto: "", categoria: "Clase", prioridad: "Media" };
const filtrosIniciales = { busqueda: "", estado: "todas", categoria: "" };

export default function App() {
  const [tareas, setTareas] = useState(leerTareas);
  const [borrador, setBorrador] = useState(borradorInicial);
  const [idEdicion, setIdEdicion] = useState(null);
  const [filtros, setFiltros] = useState(filtrosIniciales);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(clave, JSON.stringify(tareas));
    } catch (fallo) {
      console.warn("No se pudo guardar la lista en el navegador.", fallo);
    }
  }, [tareas]);

  const pendientes = tareas.filter((tarea) => !tarea.hecha).length;
  const completadas = tareas.length - pendientes;
  const busqueda = filtros.busqueda.trim().toLocaleLowerCase("es");
  const visibles = tareas.filter((tarea) => {
    const coincideTexto = tarea.texto
      .toLocaleLowerCase("es")
      .includes(busqueda);
    const coincideEstado =
      filtros.estado === "todas" ||
      (filtros.estado === "pendientes" && !tarea.hecha) ||
      (filtros.estado === "completadas" && tarea.hecha);
    const coincideCategoria =
      !filtros.categoria || filtros.categoria === tarea.categoria;
    return coincideTexto && coincideEstado && coincideCategoria;
  });
  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setBorrador((actual) => ({ ...actual, [name]: value }));
    setError("");
  }

  function cambiarFiltro(evento) {
    const { name, value } = evento.target;
    setFiltros((actual) => ({ ...actual, [name]: value }));
  }

  function cancelarEdicion() {
    setIdEdicion(null);
    setBorrador(borradorInicial);
    setError("");
  }

  function iniciarEdicion(tarea) {
    const { id, texto, categoria, prioridad } = tarea;
    setIdEdicion(id);
    setBorrador({ texto, categoria, prioridad });
    setError("");
  }

  function guardarTarea(evento) {
    evento.preventDefault();
    const texto = borrador.texto.trim();
    if (!texto || texto.length > 80) {
      setError("Escribe un título de 1 a 80 caracteres.");
      return;
    }
    const campos = { ...borrador, texto };

    if (idEdicion === null) {
      const nueva = { id: crypto.randomUUID(), ...campos, hecha: false };
      setTareas((actuales) => [...actuales, nueva]);
    } else {
      setTareas((actuales) =>
        actuales.map((tarea) =>
          tarea.id === idEdicion ? { ...tarea, ...campos } : tarea,
        ),
      );
    }
    cancelarEdicion();
  }

  function cambiarTarea(id) {
    setTareas((actuales) =>
      actuales.map((tarea) =>
        tarea.id === id ? { ...tarea, hecha: !tarea.hecha } : tarea,
      ),
    );
  }

  function eliminarTarea(id) {
    setTareas((actuales) => actuales.filter((tarea) => tarea.id !== id));
    if (id === idEdicion) cancelarEdicion();
  }
  return (
    <main className="panel">
      <h1>Mi planificador de estudio</h1>
      <p aria-live="polite">
        {tareas.length} total · {pendientes} pendientes · {completadas}{" "}
        completadas
      </p>
      {error && <p role="alert">{error}</p>}
      <TareaForm
        borrador={borrador}
        editando={idEdicion !== null}
        alCambiar={cambiarCampo}
        alGuardar={guardarTarea}
        alCancelar={cancelarEdicion}
      />
      <FiltrosTareas filtros={filtros} alCambiar={cambiarFiltro} />
      <p role="status">
        {visibles.length} de {tareas.length} tareas visibles
      </p>
      {tareas.length === 0 && <p>Aún no tienes tareas.</p>}
      {tareas.length > 0 && visibles.length === 0 && (
        <p>No hay tareas que coincidan con los filtros.</p>
      )}
      <ul className="lista">
        {visibles.map((tarea) => (
          <TareaItem
            key={tarea.id}
            tarea={tarea}
            alCambiar={cambiarTarea}
            alEditar={iniciarEdicion}
            alEliminar={eliminarTarea}
          />
        ))}
      </ul>
    </main>
  );
}
