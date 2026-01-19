import { Link } from 'react-router-dom';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface ProductListProps {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const ProductList = ({ products, loading, error }: ProductListProps) => {
  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
      {products.length > 0 ? (
        products.map((product) => (
          <div
            key={product._id}
            className="border rounded-lg p-3 sm:p-5 shadow hover:shadow-lg transition"
          >
            <img
              src={`${API_BASE}/uploads/${product.image}`}
              className="h-auto w-full object-cover rounded"
              alt={product.name}
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
            />
            <h3 className="text-lg sm:text-xl font-semibold mt-4">{product.name}</h3>
            <p className="text-base sm:text-lg font-bold mt-2">Rp {product.price.toLocaleString()}</p> 
            <Link
              to={`/products/${product._id}`}
              className="mt-4 inline-block bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] hover:from-[#154f55] hover:to-[#0f6b72] text-white px-3 sm:px-4 py-2 rounded transition shadow-sm hover:shadow-lg duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1A8E9A] w-full sm:w-auto text-sm sm:text-base" 
            >
              Detail Produk
            </Link>
          </div>
        ))
      ) : (
        <p>No products available in this category.</p>
      )}
    </div>
  );
};

export default ProductList;