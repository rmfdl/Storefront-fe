import { useState, useEffect } from "react";
import CategoryFilter from "../components/fragments/Filter";
import ProductList from "../components/fragments/ProductList";
import HeroBanner from "../components/fragments/HeroBanner";
import { fetchProducts } from "../services/product";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter berdasarkan kategori
    if (activeCategory !== "Semua") {
      filtered = filtered.filter((product) => product.category === activeCategory);
    }

    // Filter berdasarkan search 
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [activeCategory, searchQuery, products]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="w-full px-4 sm:px-10 md:px-20 lg:px-30">
      <HeroBanner />
      <div className="w-full py-4 sm:py-8 bg-white shadow-sm">
        <CategoryFilter
          onCategoryChange={handleCategoryChange}
          onSearchChange={handleSearchChange}
        />
        <div className="mb-6 sm:mb-10 py-4 sm:py-8">  
          <ProductList products={filteredProducts} loading={loading} error={error} />
        </div>
      </div>
      <section className="bg-[#336F7A] text-white text-center py-8 sm:py-16 px-4 sm:px-10">  
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Kontak Admin</h2>
        <p className="mb-6 text-gray-300 text-sm sm:text-base">
          Hubungi kami kapan saja melalui WhatsApp.
        </p>
        <a
          href="https://wa.me/6282324433012"
          target="_blank"
          className="bg-green-500 px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-green-600 transition text-sm sm:text-base"
        >
          Hubungi Kami
        </a>
      </section>
    </div>
  );
}