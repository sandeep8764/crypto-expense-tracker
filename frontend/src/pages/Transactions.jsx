import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import TransactionTable from '../components/TransactionTable';
import { useTransaction } from '../hooks/useTransaction';
import { Search } from 'lucide-react';

const CATEGORIES = ['Food', 'Shopping', 'Gaming', 'Education', 'Investment', 'Other'];

export default function Transactions() {
  const {
    transactions,
    isLoading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransaction();

  const [filters, setFilters] = useState({
    category: '',
    search: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);

  useEffect(() => {
    fetchTransactions(filters.category ? { category: filters.category } : {});
  }, [filters.category]);

  const handleCreateTransaction = async (data) => {
    try {
      if (editingId) {
        await updateTransaction(editingId, data);
        setEditingId(null);
        setEditingData(null);
      } else {
        await createTransaction(data);
      }
      await fetchTransactions(filters.category ? { category: filters.category } : {});
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleEdit = (transaction) => {
    setEditingId(transaction._id);
    setEditingData(transaction);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id);
        await fetchTransactions(filters.category ? { category: filters.category } : {});
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filters.search) {
      return (
        tx.description?.toLowerCase().includes(filters.search.toLowerCase()) ||
        tx.category.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <Navbar />

      <main className="lg:ml-64 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white">Transactions</h1>
            <p className="text-gray-400 mt-1">Manage and track your expenses</p>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
              {error}
            </div>
          )}

          {/* Add Transaction Form */}
          <TransactionForm onSubmit={handleCreateTransaction} isLoading={isLoading} initialData={editingData} />

          {/* Filters */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary"
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  />
                  <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Transactions ({filteredTransactions.length})
            </h3>
            <TransactionTable
              transactions={filteredTransactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
