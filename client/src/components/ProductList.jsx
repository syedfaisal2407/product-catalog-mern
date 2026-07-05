import ProductCard from "./ProductCard";

const ProductList = ({ products, onDelete }) => {
  if (products.length === 0) {
    return <p className="text-gray-400 text-center mt-10">No products found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ProductList;
