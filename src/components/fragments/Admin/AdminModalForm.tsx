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
  product,  // Prop untuk edit (optional)
}: {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  product?: Product | null;  // Null untuk tambah baru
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
      // Image tidak di-set ulang (asumsi tidak edit image, atau handle jika perlu)
    } else {
      // Reset untuk tambah baru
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

    if (!image && !product) {  // Image wajib untuk tambah baru, opsional untuk edit
      setErrors(["Image is required for new products"]);
      return;
    }

    try {
      const data = {
        name,
        category,
        price: Number(price),
        description,
        image: image || undefined,  // Undefined jika tidak ada
      };

      createProductSchema.omit({ image: true }).parse(data);

      if (product) {
        // Edit produk
        await updateProduct(product._id, data);
      } else {
        // Tambah produk baru
        await createProduct(data);
      }

      onSaved();  // Reload data
      onClose();  // Tutup modal
    } catch (err) {
      if (err instanceof z.ZodError) {
        setErrors(err.errors.map((e) => e.message));
      } else {
        setErrors(["Failed to save product"]);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[420px] relative p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">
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
            className="w-full border p-2 rounded"
            placeholder="Nama Produk"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <select
            className="w-full border p-2 rounded"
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
            className="w-full border p-2 rounded"
            placeholder="Harga Produk"
            value={price}
            onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")}
            required
          />

          <textarea
            className="w-full border p-2 rounded"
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
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-40 object-cover object-top rounded mb-3"
            />
          )}

          <button className="bg-green-600 text-white w-full py-2 rounded">
            {product ? "Update" : "Simpan"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminModalForm;