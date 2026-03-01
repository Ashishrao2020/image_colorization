import React from "react";
import Colorizer from "./components/Colorizer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>Reimagine the Past</h1>
        <p>Transform black & white memories into vivid color using AI.</p>
      </header>

      <Colorizer />

      <footer>
        © 2026 ColorAI • Built with React + FastAPI
      </footer>
    </div>
  );
}

export default App;