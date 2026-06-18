import { useForm } from 'react-hook-form';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = ['Food', 'Shopping', 'Gaming', 'Education', 'Investment', 'Other'];
const TRANSACTION_TYPES = ['expense', 'income'];

export default function TransactionForm({ onSubmit, isLoading, initialData }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: initialData || {},
  });
  const [isExpanded, setIsExpanded] = useState(!!initialData);

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    if (!initialData) {
      reset();
      setIsExpanded(false);
    }
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => !initialData && setIsExpanded(!isExpanded)}
      >
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Plus size={20} />
          {initialData ? 'Edit Transaction' : 'Add Transaction'}
        </h3>
        {!initialData && (
          <div className="text-gray-400">{isExpanded ? '−' : '+'}</div>
        )}
      </div>

      {isExpanded && (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="mt-6 space-y-4">
          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register('amount', { required: 'Amount is required', min: 0 })}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
            {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
            <select
              {...register('type', { required: 'Type is required' })}
              defaultValue="expense"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary"
            >
              {TRANSACTION_TYPES.map((type) => (
                <option key={type} value={type} className="bg-dark-bg">
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <select
              {...register('category', { required: 'Category is required' })}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary"
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-dark-bg">
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <input
              type="text"
              placeholder="What was this transaction for?"
              {...register('description')}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
            <input
              type="date"
              {...register('date')}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            {isLoading ? 'Saving...' : initialData ? 'Update Transaction' : 'Add Transaction'}
          </button>
        </form>
      )}
    </div>
  );
}
