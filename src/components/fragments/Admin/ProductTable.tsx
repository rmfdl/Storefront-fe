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
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus produk ini?");
    if (!confirmDelete) return;
    
    try {
      await deleteProduct(id);
      onReload();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  return (
    <div className="overflow-x-auto">  
      <table className="w-full mt-6 border min-w-[600px]">  
        <thead className="bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] text-white">
          <tr>
            <th className="p-2 sm:p-3 font-semibold text-sm sm:text-lg border-b border-teal-600">Gambar</th>  
            <th className="p-2 sm:p-3 font-semibold text-sm sm:text-lg border-b border-teal-600">Nama</th>
            <th className="p-2 sm:p-3 font-semibold text-sm sm:text-lg border-b border-teal-600">Kategori</th>
            <th className="p-2 sm:p-3 font-semibold text-sm sm:text-lg border-b border-teal-600">Harga</th>
            <th className="p-2 sm:p-3 font-semibold text-sm sm:text-lg border-b border-teal-600">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-4 text-sm sm:text-base">  
                Tidak ada produk
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product._id}>
                <td className="border p-2">
                  <img
                    src={`${API_BASE}/uploads/${product.image}`}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded"  
                    alt={product.name}
                    onError={(e) =>
                      ((e.target as HTMLImageElement).src = "/placeholder.jpg")
                    }
                  />
                </td>

                <td className="border p-2 text-sm sm:text-base">{product.name}</td>  

                <td className="border p-2">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs sm:text-sm">  
                    {product.category}
                  </span>
                </td>

                <td className="border p-2 text-sm sm:text-base">  
                  Rp {product.price.toLocaleString("id-ID")}
                </td>

                <td className="border p-2 sm:p-4 space-y-2 text-center">
                  <button
                    onClick={() => onEdit(product)}
                    className="bg-yellow-500 text-white px-2 sm:px-3 py-1 sm:py-2 rounded hover:bg-yellow-600 text-sm sm:text-base"  
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="bg-red-600 text-white px-2 sm:px-3 py-1 sm:py-2 rounded hover:bg-red-700 text-sm sm:text-base"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;