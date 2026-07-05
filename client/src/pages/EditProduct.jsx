import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct, updateProduct } from "../api/products";
import ProductForm from "../components/ProductForm";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await getProduct(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  const handleUpdate = async (formData) => {
    await updateProduct(id, formData);
    navigate("/");
  };

  if (!product) return <p className="text-center mt-10 text-gray-400">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Product</h1>
      <ProductForm initialData={product} onSubmit={handleUpdate} />
    </div>
  );
};

export default EditProduct;
