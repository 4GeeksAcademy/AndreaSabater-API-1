// Home.js
import React from "react";
import App from "./App"; // importa tu componente To-Do List

const Home = () => {
  return (
    <div className="home-container">
      <h1>Bienvenido a mi App</h1>
      <p>Gestiona tus tareas desde aquí:</p>

      {/* Renderizamos el To-Do List */}
      <App />
    </div>
  );
};

export default Home;
