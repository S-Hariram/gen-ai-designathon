import { apiClient } from './client';

export const itemsApi = {
  getAll: async (skip = 0, limit = 100) => {
    const res = await apiClient.get('/items/', { params: { skip, limit } });
    return res.data;
  },

  getById: async (id) => {
    const res = await apiClient.get(`/items/${id}`);
    return res.data;
  },

  create: async (payload) => {
    const res = await apiClient.post('/items/', payload);
    return res.data;
  },

  update: async (id, payload) => {
    const res = await apiClient.put(`/items/${id}`, payload);
    return res.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/items/${id}`);
  },
};
