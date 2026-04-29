// shared/api.js — copy this into each store's src/
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const STORE_ID = import.meta.env.VITE_STORE_ID || 'store1';

const getToken = () => localStorage.getItem('token');

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    'X-Store-ID': STORE_ID,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export const api = {
  // Auth
  signup: (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  signin: (body) => request('/api/auth/signin', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/api/auth/me'),

  // Products
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/products${qs ? '?' + qs : ''}`);
  },
  getProduct: (slug) => request(`/api/products/${slug}`),
  getFeatured: () => request('/api/products/featured/list'),
  getCategories: () => request('/api/products/categories/all'),

  // Cart
  getCart: () => request('/api/cart'),
  addToCart: (body) => request('/api/cart', { method: 'POST', body: JSON.stringify(body) }),
  updateCart: (id, quantity) => request(`/api/cart/${id}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  removeFromCart: (id) => request(`/api/cart/${id}`, { method: 'DELETE' }),
  clearCart: () => request('/api/cart', { method: 'DELETE' }),

  // Orders
  placeOrder: (body) => request('/api/orders', { method: 'POST', body: JSON.stringify(body) }),
  getOrders: () => request('/api/orders'),
  getOrder: (id) => request(`/api/orders/${id}`),

  // Profile
  updateProfile: (body) => request('/api/users/profile', { method: 'PATCH', body: JSON.stringify(body) }),
};

export default api;
