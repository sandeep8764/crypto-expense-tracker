import { useState, useCallback } from 'react';
import { transactionAPI } from '../services/api';

export const useTransaction = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchTransactions = useCallback(async (filters = {}) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await transactionAPI.getAll(filters);
      setTransactions(response.data.transactions);
      setPagination(response.data.pagination);
      return response.data.transactions;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch transactions';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTransaction = useCallback(async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await transactionAPI.create(data);
      setTransactions([response.data.transaction, ...transactions]);
      return response.data.transaction;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create transaction';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [transactions]);

  const updateTransaction = useCallback(async (id, data) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await transactionAPI.update(id, data);
      setTransactions(
        transactions.map(tx => tx._id === id ? response.data.transaction : tx)
      );
      return response.data.transaction;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update transaction';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [transactions]);

  const deleteTransaction = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setError(null);
      await transactionAPI.delete(id);
      setTransactions(transactions.filter(tx => tx._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete transaction';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [transactions]);

  const getMonthlyStats = useCallback(async (month) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await transactionAPI.getMonthlyStats({ month });
      return response.data.stats;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch stats';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    transactions,
    isLoading,
    error,
    pagination,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getMonthlyStats,
  };
};
