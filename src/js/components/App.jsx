import React, { useState, useEffect } from "react";


const App = () => {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);

  const USER = "alesanchezr"; // usuario en el playground

  const crearUsuario = async () => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/todo/todos/${USER}`,
        {
          method: "POST",
          body: JSON.stringify([]),
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.ok) console.log("Usuario creado o ya existía");
    } catch (error) {
      console.error("Error creando usuario:", error);
    }
  };

  const cargarTareas = async () => {
    try {
      setLoading(true);
      const resp = await fetch(
        `https://playground.4geeks.com/todo/todos/${USER}`
      );
      const data = await resp.json();
      setLista(data);
      setLoading(false);
    } catch (error) {
      console.error("Error cargando tareas:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      await crearUsuario();
      await cargarTareas();
    };
    init();
  }, []);

  const añadirTarea = async () => {
    if (tarea.trim() === "") return;

    const task = { label: tarea, done: false };

    fetch(`https://playground.4geeks.com/todo/todos/${USER}`, {
      method: "POST",
      body: JSON.stringify(task),
      headers: { "Content-Type": "application/json" },
    })
      .then((resp) => resp.json())
      .then(() => {
        setTarea("");
        cargarTareas();
      })
      .catch((error) => console.log("Error añadiendo tarea:", error));
  };

  const manejarEnter = (e) => {
    if (e.key === "Enter") añadirTarea();
  };

  const eliminarTarea = async (id) => {
    try {
      await fetch(
        `https://playground.4geeks.com/todo/todos/${USER}/${id}`,
        { method: "DELETE" }
      );
      await cargarTareas();
    } catch (error) {
      console.error("Error eliminando tarea:", error);
    }
  };

  const limpiarTareas = async () => {
    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${USER}`, {
        method: "DELETE",
      });
      await cargarTareas();
    } catch (error) {
      console.error("Error limpiando tareas:", error);
    }
  };

  return (
    <div className="container">
      <h1 className="title">TODOLIST</h1>

      <div className="todo-box">
        <input
          className="todo-input"
          type="text"
          placeholder="What needs to be done?"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
          onKeyDown={manejarEnter}
        />
        <button className="add-btn" onClick={añadirTarea}>
          +
        </button>

        <ul className="todo-list">
          {loading && <li className="no-tasks">Cargando...</li>}
          {!loading && lista.length === 0 && (
            <li className="no-tasks">No hay tareas, añade tareas</li>
          )}
          {!loading &&
            lista.map((t, i) => (
              <li key={i} className="todo-item">
                {t.label}
                <button
                  className="delete-btn"
                  onClick={() => eliminarTarea(t.id)}
                >
                  ✖
                </button>
              </li>
            ))}
        </ul>

        <div className="counter">
          {lista.length} item{lista.length !== 1 && "s"} left
        </div>

        {lista.length > 0 && (
          <button className="clear-btn" onClick={limpiarTareas}>
            Limpiar todas las tareas
          </button>
        )}
      </div>
    </div>
  );
};

export default App;

