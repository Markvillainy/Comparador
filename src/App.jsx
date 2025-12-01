import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CompareDrawer from "./components/CompareDrawer";



export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Router>
      {/*  Barra de navegación */}
      <Navbar onSearch={setSearchQuery} />

      {/*  Rutas principales */}
      <Routes>
        {/* Página principal (Home) con búsqueda conectada */}
        <Route path="/" element={<Home externalQuery={searchQuery} />} />

        {/* Si tienes una ruta de comparación separada */}
        <Route path="/compare" element={<CompareDrawer />} />

        {/* Ejemplo: otras páginas opcionales */}
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </Router>
  );
}
