const BASE_URL = 'http://localhost:5000/api';

const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers as HeadersInit;
};

const getUploadHeaders = (): HeadersInit => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers as HeadersInit;
};

export const api = {
  // ─── Products ────────────────────────────────────────────────────────────────
  getProducts: async (params?: { keyword?: string; search?: string; category?: string; pageNumber?: number; pageSize?: number }) => {
    const query = new URLSearchParams(params as any).toString();
    const response = await fetch(`${BASE_URL}/products?${query}`);
    return response.json();
  },

  getProduct: async (id: string) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    return response.json();
  },

  getProductsByCategory: async (category: string) => {
    const response = await fetch(`${BASE_URL}/products?category=${encodeURIComponent(category)}&pageSize=6`);
    return response.json();
  },

  getSellerProducts: async () => {
    const response = await fetch(`${BASE_URL}/products/seller`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  createProduct: async (productData: any) => {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });
    return response.json();
  },

  updateProduct: async (id: string, productData: any) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData),
    });
    return response.json();
  },

  deleteProduct: async (id: string) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  uploadImage: async (formData: FormData) => {
    const response = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      headers: getUploadHeaders(),
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Image upload failed');
    return data;
  },

  // ─── Auth ─────────────────────────────────────────────────────────────────────
  login: async (credentials: any) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('userInfo', JSON.stringify(data));
    }
    return data;
  },

  register: async (userData: any) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Registration failed');
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('userInfo', JSON.stringify(data));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
  },

  getCurrentUser: () => {
    const info = localStorage.getItem('userInfo');
    return info ? JSON.parse(info) : null;
  },

  fetchCurrentUser: async () => {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to load profile');
    const existing = api.getCurrentUser() || {};
    localStorage.setItem('userInfo', JSON.stringify({ ...existing, ...data }));
    return data;
  },

  updateProfile: async (profileData: any) => {
    const response = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to update profile');
    const existing = api.getCurrentUser() || {};
    localStorage.setItem('userInfo', JSON.stringify({ ...existing, ...data }));
    return data;
  },

  isLoggedIn: () => !!localStorage.getItem('token'),

  // ─── Cart ─────────────────────────────────────────────────────────────────────
  getCart: async () => {
    const response = await fetch(`${BASE_URL}/cart`, { headers: getAuthHeaders() });
    return response.json();
  },

  addToCart: async (productId: string, quantity: number = 1, size: string = '', color: string = '') => {
    const response = await fetch(`${BASE_URL}/cart`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ productId, quantity, size, color }),
    });
    return response.json();
  },

  removeFromCart: async (cartItemId: string) => {
    const response = await fetch(`${BASE_URL}/cart/${cartItemId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  updateCartQuantity: async (cartItemId: string, quantity: number) => {
    const response = await fetch(`${BASE_URL}/cart/${cartItemId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ quantity }),
    });
    return response.json();
  },

  // ─── Wishlist ─────────────────────────────────────────────────────────────────
  getWishlist: async () => {
    const response = await fetch(`${BASE_URL}/wishlist`, { headers: getAuthHeaders() });
    return response.json();
  },

  addToWishlist: async (productId: string) => {
    const response = await fetch(`${BASE_URL}/wishlist/${productId}`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  removeFromWishlist: async (productId: string) => {
    const response = await fetch(`${BASE_URL}/wishlist/${productId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  // ─── Orders ───────────────────────────────────────────────────────────────────
  placeOrder: async (orderData: { products: any[]; shippingAddress: string; totalAmount: number }) => {
    const response = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(orderData),
    });
    return response.json();
  },

  getMyOrders: async () => {
    const response = await fetch(`${BASE_URL}/orders/user`, { headers: getAuthHeaders() });
    return response.json();
  },

  getSellerOrders: async () => {
    const response = await fetch(`${BASE_URL}/orders/seller`, { headers: getAuthHeaders() });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to load seller orders');
    return data;
  },

  getSellerDashboard: async () => {
    const response = await fetch(`${BASE_URL}/seller/dashboard`, { headers: getAuthHeaders() });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to load seller dashboard');
    return data;
  },
};
