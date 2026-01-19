import { useState, useEffect } from "react";
import { createProduct, updateProduct } from "../../../services/product";
import { createProductSchema, categories } from "../../../schemas/product.schema";
import { z } from "zod";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

const AdminModalForm = ({
  isOpen,
  onClose,
  onSaved,
  product,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  product?: Product | null;
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(product.category);
      setPrice(product.price);
      setDescription(product.description);
      setPreview(`${API_BASE}/uploads/${product.image}`);
    } else {
      setName("");
      setCategory("");
      setPrice("");
      setDescription("");
      setImage(null);
      setPreview(null);
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    if (!image && !product) {
      setErrors(["Image is required for new products"]);
      return;
    }

    try {
      const data = {
        name,
        category,
        price: Number(price),
        description,
        image: image || undefined,
      };

      createProductSchema.omit({ image: true }).parse(data);

      if (product) {
        await updateProduct(product._id, data);
      } else {
        // image is required for new products (checked above), assert non-null for create
        await createProduct({ ...data, image: image! });
      }

      onSaved();
      onClose();
    } catch (err) {
      if (err instanceof z.ZodError) {
        setErrors(err.issues.map((issue: z.ZodIssue) => issue.message));
      } else {
        setErrors(["Failed to save product"]);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">  {/* Padding untuk mobile */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl relative p-4 sm:p-6">  {/* Width responsive */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-lg sm:text-xl font-semibold mb-4">  {/* Text responsive */}
          {product ? "Edit Produk" : "Tambah Produk"}
        </h2>

        {errors.length > 0 && (
          <div className="text-red-600 mb-3">
            {errors.map((err, i) => (
              <p key={i}>{err}</p>
            ))}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            className="w-full border p-2 rounded text-sm sm:text-base"  
            placeholder="Nama Produk"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <select
            className="w-full border p-2 rounded text-sm sm:text-base"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="number"
            className="w-full border p-2 rounded text-sm sm:text-base"
            placeholder="Harga Produk"
            value={price}
            onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")}
            required
          />

          <textarea
            className="w-full border p-2 rounded text-sm sm:text-base"
            placeholder="Deskripsi Produk"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }}
            className="w-full text-sm sm:text-base"
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-32 sm:h-40 object-cover object-top rounded mb-3" 
            />
          )}

          <button className="bg-teal-700 text-white w-full py-2 rounded text-sm sm:text-base hover:bg-teal-600">  
            {product ? "Update" : "Simpan"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminModalForm;