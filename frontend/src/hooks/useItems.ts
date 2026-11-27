import { useState, useEffect, useCallback } from 'react';
import { itemsApi } from '../api/itemsApi';
import { Item, ItemCreateInput } from '../types/item';

export function useItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await itemsApi.getAll();
      setItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load items');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const addItem = async (input: ItemCreateInput) => {
    try {
      const newItem = await itemsApi.create(input);
      setItems((prev) => [newItem, ...prev]);
      return newItem;
    } catch (err: any) {
      setError(err.message || 'Failed to create item');
      throw err;
    }
  };

  const removeItem = async (id: number) => {
    try {
      await itemsApi.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete item');
      throw err;
    }
  };

  return {
    items,
    loading,
    error,
    refresh: fetchItems,
    addItem,
    removeItem,
  };
}
