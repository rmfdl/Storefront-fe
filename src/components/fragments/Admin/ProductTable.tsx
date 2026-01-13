import { deleteProduct } from '../../../services/product';
import { Trash2, Pencil } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onReload: () => void;
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const ProductTable = ({ products, onEdit, onReload }: ProductTableProps) => {
  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      onReload();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  return (
    <table className="w-full mt-6 border">
      <thead className="bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] text-white">
        <tr>
          <th className="p-3 font-semibold text-lg border-b border-teal-600">Gambar</th>
          <th className="p-3 font-semibold text-lg border-b border-teal-600">Nama</th>
          <th className="p-3 font-semibold text-lg border-b border-teal-600">Kategori</th>
          <th className="p-3 font-semibold text-lg border-b border-teal-600">Harga</th>
          <th className="p-3 font-semibold text-lg border-b border-teal-600">Aksi</th>
        </tr>
      </thead>

      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan={5} className="text-center p-4">
              Tidak ada produk
            </td>
          </tr>
        ) : (
          products.map((product) => (
            <tr key={product._id}>
              <td className="border p-2">
                <img
                  src={`${API_BASE}/uploads/${product.image}`}
                  className="w-16 h-16 object-cover rounded"
                  alt={product.name}
                  onError={(e) =>
                    ((e.target as HTMLImageElement).src = "/placeholder.jpg")
                  }
                />
              </td>

              <td className="border p-2">{product.name}</td>

              <td className="border p-2">
                <span className="px-2 py-1 bg-slate-100 rounded text-sm">
                  {product.category}
                </span>
              </td>

              <td className="border p-2">
                Rp {product.price.toLocaleString("id-ID")}
              </td>

              <td className="border p-4 space-y-2 text-center">
                <button
                  onClick={() => onEdit(product)}
                  className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
                >
                  <Pencil size={18} />
                </button>

                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
