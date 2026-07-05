import { useState } from "react";

const ProductForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    price: initialData.price || "",
    quantity: initialData.quantity || "",
    description: initialData.description || "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(initialData.image || "");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    if (imageFile) {
      data.append("image", imageFile);
    } else if (initialData.image) {
      data.append("image", initialData.image);
    }
    onSubmit(data);
  };

  const inputClass =
    "border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400";

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product name"
        required
        className={inputClass}
      />
      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        type="number"
        required
        className={inputClass}
      />
      <input
        name="quantity"
        value={formData.quantity}
        onChange={handleChange}
        placeholder="Quantity"
        type="number"
        className={inputClass}
      />
      <input
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        className={inputClass}
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-600 font-medium">Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="text-sm text-gray-500 file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
        />
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg border border-gray-200"
          />
        )}
      </div>

      <button
        type="submit"
        className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 rounded-lg text-sm cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
};

export default ProductForm;
