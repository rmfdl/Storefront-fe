// // may use later for better api management

// const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// class ApiClient {
//   private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
//     const defaultHeaders = {
//       'Content-Type': 'application/json',
//       ...options.headers,
//     };

//     // Remove Content-Type for FormData
//     const isFormData = options.body instanceof FormData;
//     if (isFormData) {
//       delete defaultHeaders['Content-Type'];
//     }

//     const response = await fetch(`${API_BASE}${endpoint}`, {
//       ...options,
//       credentials: 'include',
//       headers: defaultHeaders,
//     });

//     if (!response.ok) {
//       const error = await response.json().catch(() => ({ 
//         message: `HTTP ${response.status}: ${response.statusText}` 
//       }));
//       throw new Error(error.message || 'Request failed');
//     }

//     return response.json();
//   }

//   // ========== AUTH METHODS ==========
//   async checkAuth() {
//     return this.request<{ message: string; user: any }>('/auth/check');
//   }

//   async login(email: string, password: string) {
//     return this.request<{ message: string }>('/auth/login', {
//       method: 'POST',
//       body: JSON.stringify({ email, password }),
//     });
//   }

//   async logout() {
//     return this.request<{ message: string }>('/auth/logout', {
//       method: 'POST',
//     });
//   }

//   // ========== PRODUCT METHODS ==========
//   // PUBLIC endpoints
//   async getProducts() {
//     return this.request<any[]>('/products');
//   }

//   async getProductById(id: string) {
//     return this.request<any>(`/products/${id}`);
//   }

//   // ADMIN endpoints
//   async getAdminProducts(params: {
//     page?: number;
//     limit?: number;
//     search?: string;
//     category?: string;
//   }) {
//     const query = new URLSearchParams();
    
//     if (params.page) query.append('page', params.page.toString());
//     if (params.limit) query.append('limit', params.limit.toString());
//     if (params.search) query.append('search', params.search);
//     if (params.category) query.append('category', params.category);

//     return this.request<{
//       products: any[];
//       totalPages: number;
//       currentPage: number;
//     }>(`/products/admin?${query.toString()}`);
//   }

//   async createProduct(data: {
//     name: string;
//     category: string;
//     price: number;
//     description: string;
//     image: File;
//   }) {
//     const formData = new FormData();
//     formData.append('name', data.name);
//     formData.append('category', data.category);
//     formData.append('price', data.price.toString());
//     formData.append('description', data.description);
//     formData.append('image', data.image);

//     return this.request<any>('/products', {
//       method: 'POST',
//       body: formData,
//     });
//   }

//   async updateProduct(id: string, data: {
//     name: string;
//     category: string;
//     price: number;
//     description: string;
//     image?: File;
//   }) {
//     const formData = new FormData();
//     formData.append('name', data.name);
//     formData.append('category', data.category);
//     formData.append('price', data.price.toString());
//     formData.append('description', data.description);
//     if (data.image) formData.append('image', data.image);

//     return this.request<any>(`/products/${id}`, {
//       method: 'PUT',
//       body: formData,
//     });
//   }

//   async deleteProduct(id: string) {
//     return this.request<{ message: string }>(`/products/${id}`, {
//       method: 'DELETE',
//     });
//   }
// }

// export const api = new ApiClient();