export default function FilterSidebar({ onFilter }) {
  const applyFilter = () => {
    const min = document.getElementById("minPrice").value;
    const max = document.getElementById("maxPrice").value;
    const stores = Array.from(document.querySelectorAll(".store-check:checked")).map(
      (el) => el.value
    );
    onFilter({ min, max, stores });
  };

  return (
    <aside className="w-64 bg-gray-50 border-r p-4 hidden md:block">
      <h2 className="font-semibold mb-3 text-gray-700">Filtros</h2>

      <div className="mb-4">
        <h3 className="font-medium text-sm mb-1">Tienda</h3>
        {["Amazon", "Mercado Libre"].map((store) => (
          <label key={store} className="block text-sm text-gray-600">
            <input type="checkbox" className="mr-2 store-check" value={store} /> {store}
          </label>
        ))}
      </div>

      <div className="mb-4">
        <h3 className="font-medium text-sm mb-1">Precio</h3>
        <div className="flex space-x-2">
          <input id="minPrice" type="number" placeholder="Min" className="border w-1/2 p-1 rounded" />
          <input id="maxPrice" type="number" placeholder="Max" className="border w-1/2 p-1 rounded" />
        </div>
      </div>

      <button
        onClick={applyFilter}
        className="bg-blue-600 w-full text-white py-2 rounded-md hover:bg-blue-700"
      >
        Aplicar
      </button>
    </aside>
  );
}
