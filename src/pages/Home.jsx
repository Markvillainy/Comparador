import { useEffect, useState } from "react";
import { getProducts } from "../services/productservice";
import FilterSidebar from "../components/FilterSideBar";
import ProductCard from "../components/productcard";
import CompareDrawer from "../components/CompareDrawer";

export default function Home({ externalQuery = "" }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setFiltered(data);
    });
  }, []);

  useEffect(() => {
    if (externalQuery.trim() !== "") {
      setQuery(externalQuery);
      handleSearch(externalQuery);
    } else if (externalQuery.trim() === "") {
      getProducts().then((data) => {
        setProducts(data);
        setFiltered(data);
      });
    }
  }, [externalQuery]);

const handleSearch = async (searchTerm = "") => {
  try {
    const res = await fetch(
      `http://localhost:3001/api/search?product=${encodeURIComponent(searchTerm)}`
    );

    const raw = await res.json();

    // 🔥 Transformar el JSON del backend en formato compatible con tarjetas
    const flat = raw.flatMap(storeEntry =>
      storeEntry.results.map((item, index) => ({
        id: `${storeEntry.store}-${index}`,
        title: item.title || "Sin nombre",
        price: Number(item.price?.replace(/[^\d]/g, "")) || 0,
        link: item.link || "",
        image: item.image || "",
        store: storeEntry.store,
      }))
    );

    setProducts(flat);
    setFiltered(flat);
  } catch (error) {
    console.error("Error al buscar productos:", error);
  }
};


  const handleFilter = (criteria) => {
    let results = [...products];

    if (criteria.store) {
      results = results.filter((p) => p.store === criteria.store);
    }

    if (criteria.minPrice !== undefined && criteria.maxPrice !== undefined) {
      results = results.filter(
        (p) => p.price >= criteria.minPrice && p.price <= criteria.maxPrice
      );
    }

    setFiltered(results);
  };

  const handleCompare = (product) => {
    if (compareList.find((item) => item.id === product.id)) {
      setCompareList(compareList.filter((item) => item.id !== product.id));
    } else {
      setCompareList([...compareList, product]);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Panel lateral de filtros */}
      <FilterSidebar onFilter={handleFilter} />

      {/* Sección principal */}
      <main className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-6">
          Resultados {query && `para "${query}"`}
        </h2>

        {/* Lista de productos */}
        {filtered.length === 0 ? (
          <p className="text-gray-600">No se encontraron productos.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onCompare={handleCompare}
                isCompared={compareList.some((p) => p.id === product.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Drawer de comparación */}
      <CompareDrawer items={compareList} />
    </div>
  );
}
