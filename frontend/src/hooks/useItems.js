import { useState, useEffect, useCallback } from 'react';
import { itemsApi } from '../api/itemsApi';

export function useItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await itemsApi.getAll();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Failed to load items');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const addItem = async (input) => {
    try {
      const newItem = await itemsApi.create(input);
      setItems((prev) => [newItem, ...prev]);
      return newItem;
    } catch (err) {
      setError(err.message || 'Failed to create item');
      throw err;
    }
  };

  const removeItem = async (id) => {
    try {
      await itemsApi.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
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
