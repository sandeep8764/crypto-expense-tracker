import { useState, useCallback } from 'react';
import { budgetAPI } from '../services/api';

export const useBudget = () => {
  const [budgets, setBudgets] = useState([]);
  const [currentBudget, setCurrentBudget] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBudgets = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await budgetAPI.getAll();
      setBudgets(response.data.budgets);
      return response.data.budgets;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch budgets';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchCurrentMonthBudget = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await budgetAPI.getCurrentMonth();
      setCurrentBudget(response.data.budget);
      return response.data.budget;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch current budget';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBudget = useCallback(async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await budgetAPI.create(data);
      setBudgets([response.data.budget, ...budgets]);
      if (!currentBudget) {
        setCurrentBudget(response.data.budget);
      }
      return response.data.budget;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create budget';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [budgets, currentBudget]);

  const updateBudget = useCallback(async (id, data) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await budgetAPI.update(id, data);
      setBudgets(budgets.map(b => b._id === id ? response.data.budget : b));
      if (currentBudget?._id === id) {
        setCurrentBudget(response.data.budget);
      }
      return response.data.budget;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update budget';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [budgets, currentBudget]);

  const deleteBudget = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);
      await budgetAPI.delete(id);
      setBudgets(budgets.filter(b => b._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete budget';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [budgets]);

  return {
    budgets,
    currentBudget,
    isLoading,
    error,
    fetchBudgets,
    fetchCurrentMonthBudget,
    createBudget,
    updateBudget,
    deleteBudget,
  };
};
