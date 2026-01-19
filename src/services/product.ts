import { createProductSchema } from "../schemas/product.schema";

// const API_URL = "http://localhost:4000/products";
// const API_URL = "https://ug4jqnv8t.localto.net/products";
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const API_URL = `${API_BASE}/products`;

export const fetchProducts = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

export const fetchProductById = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Produk tidak ditemukan");
  return res.json();
};

export const createProduct = async (data: {
  name: string;
  category: string;
  price: number;
  description: string;
  image: File;
}) => {
  // Validate using Zod (ignore image)
  createProductSchema.omit({ image: true }).parse(data);

  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("category", data.category);
  formData.append("price", data.price.toString());
  formData.append("description", data.description);
  formData.append("image", data.image);

  const res = await fetch(API_URL, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to create product");
  return res.json();
};

export const deleteProduct = async (id: string) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete product");
  return res.json();
};

export const updateProduct = async (id: string, data: {
  name: string;
  category: string;
  price: number;
  description: string;
  image?: File;
}) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("category", data.category);
  formData.append("price", data.price.toString());
  formData.append("description", data.description);
  if (data.image) formData.append("image", data.image);

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to update product");
  return res.json();
};

export const fetchAdminProducts = async ({
  page = 1,
  limit = 10,
  search = "",
  category = "",
}: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    category,
  });

  const res = await fetch(`${API_URL}/admin?${params.toString()}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to fetch admin products");

  return res.json();
};
