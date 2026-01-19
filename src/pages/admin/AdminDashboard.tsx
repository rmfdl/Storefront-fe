import { useState, useRef } from "react";
import { useAdminProducts } from "../../hooks/useAdminProduct"; 
import ProductTable from "../../components/fragments/Admin/ProductTable";
import AdminModalForm from "../../components/fragments/Admin/AdminModalForm";
import HeroBanner from "../../components/fragments/HeroBanner";

const AdminDashboard = () => {
  const {
    products,
    pagination,
    loading,
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    reload,
  } = useAdminProducts();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="w-full px-4 sm:px-10 md:px-20 lg:px-30 py-3 mx-auto">  
      <HeroBanner />

      {/* SEARCH DAN FILTER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center my-4 gap-4">  
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">  
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
              setTimeout(() => searchInputRef.current?.focus(), 0);
            }}
            className="border px-4 py-2 rounded w-full sm:w-64"  
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="border px-4 py-2 rounded w-full sm:w-auto"  
          >
            <option value="">Semua Kategori</option>
            <option value="Free Courses">Free Courses</option>
            <option value="Scholarship Mentoring">Scholarship Mentoring</option>
            <option value="TOEFL/IELTS">TOEFL/IELTS</option>
            <option value="Grammar">Grammar</option>
            <option value="Convo">Convo</option>
            <option value="English for Specific Purpose">English for Specific Purpose</option>
            <option value="Scholarship Support Service">Scholarship Support Service</option>
            <option value="Product Digital">Product Digital</option>
          </select>
        </div>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setModalOpen(true);
          }}
          className="bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] hover:from-[#154f55] hover:to-[#0f6b72] text-white px-4 py-2 rounded shadow-sm hover:shadow-lg  duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#1A8E9A] w-full sm:w-auto"
        >
          + Tambah Produk
        </button>
      </div>

      <AdminModalForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={reload}
        product={selectedProduct}
      />

      <ProductTable
        products={products}
        onEdit={(product) => {
          setSelectedProduct(product);
          setModalOpen(true);
        }}
        onReload={reload}
      />

      {/* PAGINATION DI BAWAH TABEL */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center mt-6 gap-2 flex-wrap">  
          <button
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            className="px-3 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 text-sm sm:text-base"  
          >
            Prev
          </button>

          {/* Angka Halaman */}
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`px-3 py-2 border rounded text-sm sm:text-base ${
                page === num ? 'bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] text-white' : 'hover:bg-gray-100'
              }`}
            >
              {num}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= pagination.totalPages}
            className="px-3 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 text-sm sm:text-base"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;