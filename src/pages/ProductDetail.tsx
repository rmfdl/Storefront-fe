import { fetchProductById } from "../services/product";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    fetchProductById(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!product) return <div className="p-6 text-red-500">Produk tidak ditemukan</div>;

  const whatsappLink = `https://wa.me/6282324433012?text=Halo, saya tertarik dengan produk: ${product.name} - Harga: Rp${product.price.toLocaleString()}`;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* KIRI */}
        <div className="w-full md:w-[420px]">
          <img
            src={`${API_BASE}/uploads/${product.image}`}
            alt={product.name}
            className="w-full h-auto rounded-xl object-cover shadow"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg";
            }}
          />
        </div>

        {/* KANAN */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <p className="text-xl text-gray-600 mt-2">
            Rp {product.price.toLocaleString()}
          </p>

          <p className="mt-4 text-gray-700 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600 transition-colors"
            >
              Pesan via WhatsApp
            </a>

            <Link
              to="/"
              className="bg-gray-500 text-white px-5 py-2 rounded hover:bg-gray-600 transition-colors"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ProductDetail;