import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'https://on-wifi.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// User endpoints
export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getSubscriptions: () => api.get('/users/subscriptions'),
  getAllUsers: () => api.get('/users'),
};

// Plan endpoints
export const planService = {
  getAll: () => api.get('/plans'),
  getById: (id) => api.get(`/plans/${id}`),
  create: (data) => api.post('/plans', data),
  update: (id, data) => api.put(`/plans/${id}`, data),
  subscribe: (id) => api.post(`/plans/${id}/subscribe`),
};

// Billing endpoints
export const billingService = {
  getUserBilling: () => api.get('/billing'),
  getById: (id) => api.get(`/billing/${id}`),
  getAll: () => api.get('/billing/admin/all'),
  create: (data) => api.post('/billing', data),
};

// Payment endpoints
export const paymentService = {
  getPayments: () => api.get('/payments'),
  makePayment: (data) => api.post('/payments', data),
  getAllPayments: () => api.get('/payments/admin/all'),
};

// Usage endpoints
export const usageService = {
  getUsage: () => api.get('/usage'),
  recordSession: (data) => api.post('/usage/session', data),
  getStats: () => api.get('/usage/admin/stats'),
};

export default api;
