import axios from 'axios';

const API_BASE = 'https://fakestoreapi.com';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const productsApi = {
  getAll: (params = {}) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getCategories: () => api.get('/products/categories'),
  getByCategory: (category, params = {}) =>
    api.get(`/products/category/${category}`, { params }),
};

export const usersApi = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
};

export const cartsApi = {
  getAll: () => api.get('/carts'),
  getById: (id) => api.get(`/carts/${id}`),
  getByUser: (userId) => api.get(`/carts/user/${userId}`),
};

export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
};

export default api;
