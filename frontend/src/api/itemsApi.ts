import { apiClient } from './client';
import { Item, ItemCreateInput, ItemUpdateInput } from '../types/item';

export const itemsApi = {
  getAll: async (skip = 0, limit = 100): Promise<Item[]> => {
    const res = await apiClient.get<Item[]>('/items/', { params: { skip, limit } });
    return res.data;
  },

  getById: async (id: number): Promise<Item> => {
    const res = await apiClient.get<Item>(`/items/${id}`);
    return res.data;
  },

  create: async (payload: ItemCreateInput): Promise<Item> => {
    const res = await apiClient.post<Item>('/items/', payload);
    return res.data;
  },

  update: async (id: number, payload: ItemUpdateInput): Promise<Item> => {
    const res = await apiClient.put<Item>(`/items/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/items/${id}`);
  },
};
