export default function CompareDrawer({ items, onClose }) {
  if (!items.length) return null;

  return (
    <div className="fixed bottom-0 right-0 bg-white shadow-2xl border-t w-full md:w-1/2 p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-bold">🧾 Comparando productos</h2>
        <button onClick={onClose} className="text-red-600 font-semibold">Cerrar ✕</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p.id} className="border rounded-lg p-3 text-center">
            <img src={p.image} alt={p.title} className="h-24 mx-auto mb-2" />
            <h3 className="font-semibold text-sm">{p.store}</h3>
            <p className="text-blue-600 font-bold">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
