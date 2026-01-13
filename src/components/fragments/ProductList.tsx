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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.length > 0 ? (
        products.map((product) => (
          <div
            key={product._id}
            className="border rounded-lg p-5 shadow hover:shadow-lg transition"
          >
            <img
              src={`${API_BASE}/uploads/${product.image}`}
              className="h-auto w-full object-cover rounded"
              alt={product.name}
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
            />
            <h3 className="text-xl font-semibold mt-4">{product.name}</h3>
            {/* <p className="text-gray-600 mt-2">{product.description}</p> */}
            <p className="text-lg font-bold mt-2">Rp {product.price.toLocaleString()}</p>
            <Link
              to={`/products/${product._id}`}
              className="mt-4 inline-block bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] text-white px-4 py-2 rounded hover:bg-blue-600 transition"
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