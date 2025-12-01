export default function ProductCard({ product, onCompare }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <img
  src={product.image}
  alt={product.title}
 className="h-40 object-contain mx-auto mb-3" />
      <h3 className="text-md font-semibold mb-1">{product.title}</h3>
      <p className="text-gray-500 text-sm mb-2">{product.store}</p>

      <div className="flex justify-between items-center mb-2">
        <span className="text-lg font-bold text-blue-600">${product.price}</span>
        {product.discount && (
          <span className="text-sm text-green-600 font-medium">-{product.discount}%</span>
        )}
      </div>

      <div className="mt-auto flex flex-col space-y-2">
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700"
        >
          Ver oferta
        </a>

        <button
          onClick={() => onCompare(product)}
          disabled={!product.available}
          className={`py-2 rounded-md border ${
            product.available
              ? "border-blue-600 text-blue-600 hover:bg-blue-50"
              : "border-gray-300 text-gray-400 cursor-not-allowed"
          }`}
        >
          {product.available ? "Comparar" : ""}
        </button>
      </div>
    </div>
  );
}

