import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Users from "./pages/Users";
import DetalleUsuario from "./pages/DetalleUsuario";
import Photos from "./pages/Photos";
import NoEncontrada from "./pages/NoEncontrada";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-fondo">
      <Navbar />

      {/* flex-1 para que el footer siempre quede abajo */}
      <main className="flex-1">
        <Routes>
          {/* Rutas estaticas */}
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/photos" element={<Photos />} />

          {/* Ruta dinamica: el :id cambia segun el usuario */}
          <Route path="/users/:id" element={<DetalleUsuario />} />

          {/* Si escriben una ruta que no existe */}
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
