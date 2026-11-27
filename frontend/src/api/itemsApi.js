import { apiClient } from './client';

export const itemsApi = {
  getAll: async (skip = 0, limit = 100) => {
    const res = await apiClient.get('/items/', { params: { skip, limit } });
    // Unwraps the unified ApiResponse envelope: res.data.data
    return res.data?.data || [];
  },

  getById: async (id) => {
    const res = await apiClient.get(`/items/${id}`);
    return res.data?.data;
  },

  create: async (payload) => {
    const res = await apiClient.post('/items/', payload);
    return res.data?.data;
  },

  update: async (id, payload) => {
    const res = await apiClient.put(`/items/${id}`, payload);
    return res.data?.data;
  },

  delete: async (id) => {
    const res = await apiClient.delete(`/items/${id}`);
    return res.data;
  },
};
