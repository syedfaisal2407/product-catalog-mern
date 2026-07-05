import { Link } from "react-router-dom";

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex flex-col gap-3">
      {product.image && (
        <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg" />
      )}
      <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
      <p className="text-gray-500 text-sm">{product.description || "No description"}</p>
      <div className="flex justify-between text-sm text-gray-600">
        <span>Qty: {product.quantity}</span>
        <span className="text-lg font-bold text-indigo-600">${product.price}</span>
      </div>
      <div className="flex gap-2 mt-auto">
        <Link
          to={`/edit/${product._id}`}
          className="flex-1 text-center bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium py-2 rounded-lg"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(product._id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 rounded-lg cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
