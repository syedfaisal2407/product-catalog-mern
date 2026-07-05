import { useEffect, useState } from "react";
import { createProduct, deleteProduct, getProducts } from "../api/products";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [formKey, setFormKey] = useState(0);

  const fetchProducts = async () => {
    const { data } = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreate = async (formData) => {
    await createProduct(formData);
    await fetchProducts();
    setFormKey((k) => k + 1);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    await fetchProducts();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Products</h1>
      <div className="mb-8">
        <ProductForm key={formKey} onSubmit={handleCreate} />
      </div>
      <ProductList products={products} onDelete={handleDelete} />
    </div>
  );
};

export default Home;
