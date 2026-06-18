import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BudgetCard from '../components/BudgetCard';
import { useBudget } from '../hooks/useBudget';
import { Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function Budget() {
  const {
    budgets,
    currentBudget,
    isLoading,
    error,
    fetchBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
  } = useBudget();

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBudgets();
  }, []);

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await updateBudget(editingId, data);
        setEditingId(null);
      } else {
        await createBudget({
          ...data,
          month: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0'),
        });
      }
      reset();
      setShowForm(false);
      await fetchBudgets();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleEdit = (budget) => {
    setEditingId(budget._id);
    reset({ monthlyLimit: budget.monthlyLimit });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await deleteBudget(id);
        await fetchBudgets();
      } catch (err) {
        console.error('Error:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <Navbar />

      <main className="lg:ml-64 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Budget Management</h1>
              <p className="text-gray-400 mt-1">Set and track your monthly budgets</p>
            </div>
            <button
              onClick={() => {
                setEditingId(null);
                reset();
                setShowForm(!showForm);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
            >
              <Plus size={20} />
              New Budget
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
              {error}
            </div>
          )}

          {/* Add/Edit Budget Form */}
          {showForm && (
            <div className="bg-dark-card border border-dark-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                {editingId ? 'Edit Budget' : 'Create New Budget'}
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Monthly Limit
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...register('monthlyLimit', {
                      required: 'Monthly limit is required',
                      min: { value: 0, message: 'Must be positive' },
                    })}
                    className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  />
                  {errors.monthlyLimit && (
                    <p className="text-red-500 text-sm mt-1">{errors.monthlyLimit.message}</p>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors"
                  >
                    {isLoading ? 'Saving...' : editingId ? 'Update Budget' : 'Create Budget'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                      reset();
                    }}
                    className="flex-1 px-4 py-2 bg-dark-border hover:bg-dark-border/50 text-white rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Current Month Budget */}
          {currentBudget && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Current Month Budget</h3>
              <BudgetCard
                budget={currentBudget}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          )}

          {/* All Budgets */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 mx-auto mb-4 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              <p className="text-gray-400">Loading budgets...</p>
            </div>
          ) : budgets.length === 0 ? (
            <div className="bg-dark-card border border-dark-border rounded-lg p-12 text-center">
              <p className="text-gray-400 mb-4">No budgets created yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
              >
                Create Your First Budget
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">All Budgets</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {budgets.map((budget) => (
                  <BudgetCard
                    key={budget._id}
                    budget={budget}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
