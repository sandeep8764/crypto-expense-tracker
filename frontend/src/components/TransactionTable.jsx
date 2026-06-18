import { Trash2, Edit2 } from 'lucide-react';

export default function TransactionTable({ transactions, onEdit, onDelete, isLoading }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-500/20 text-orange-400',
      Shopping: 'bg-pink-500/20 text-pink-400',
      Gaming: 'bg-purple-500/20 text-purple-400',
      Education: 'bg-blue-500/20 text-blue-400',
      Investment: 'bg-green-500/20 text-green-400',
      Other: 'bg-gray-500/20 text-gray-400',
    };
    return colors[category] || colors.Other;
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-dark-card border border-dark-border rounded-lg p-8 text-center">
        <p className="text-gray-400">No transactions yet. Start by adding one!</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-dark-border">
            <tr className="bg-dark-bg/50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Description</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Amount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Type</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx._id} className="border-b border-dark-border hover:bg-dark-bg/30 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-300">{formatDate(tx.date)}</td>
                <td className="px-6 py-4 text-sm text-white">{tx.description || '—'}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(tx.category)}`}>
                    {tx.category}
                  </span>
                </td>
                <td className={`px-6 py-4 text-sm font-semibold ${tx.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.type === 'income' ? '+' : '-'}${parseFloat(tx.amount).toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${tx.type === 'income' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {tx.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(tx)}
                      disabled={isLoading}
                      className="p-2 hover:bg-dark-border rounded-lg transition-colors disabled:opacity-50"
                      title="Edit"
                    >
                      <Edit2 size={18} className="text-blue-400" />
                    </button>
                    <button
                      onClick={() => onDelete(tx._id)}
                      disabled={isLoading}
                      className="p-2 hover:bg-dark-border rounded-lg transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      <Trash2 size={18} className="text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
