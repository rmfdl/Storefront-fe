import { useEffect, useState } from "react";
import { fetchAdminProducts } from "../services/product";

export const useAdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");  // Tambah state debounced
  const [category, setCategory] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminProducts({
        page,
        search: debouncedSearch,  // Pakai debouncedSearch
        category,
      });
      setProducts(res.data);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, debouncedSearch, category]);  // Trigger saat debouncedSearch berubah

  return {
    products,
    pagination,
    loading,
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    reload: load,
  };
};