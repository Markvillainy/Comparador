import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center space-x-3">
        <span className="text-2xl">🛒</span>
        <h1 className="text-lg font-bold">Comparador de Precios</h1>
      </div>

      {/* 🔍 Campo de búsqueda */}
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-3 py-1 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          className="bg-blue-800 hover:bg-blue-700 px-3 py-1 rounded-md"
        >
          Buscar
        </button>
      </form>

      <div className="flex space-x-4">
        <Link to="/">Inicio</Link>
       
      </div>
    </nav>
  );
}
