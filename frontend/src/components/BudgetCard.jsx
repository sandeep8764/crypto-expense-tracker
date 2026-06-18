export default function BudgetCard({ budget, onEdit, onDelete }) {
  const getPercentageColor = (percentage) => {
    if (percentage <= 50) return 'bg-green-500';
    if (percentage <= 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const percentage = budget.monthlyLimit > 0 
    ? Math.round((budget.spent / budget.monthlyLimit) * 100)
    : 0;

  const remaining = Math.max(0, budget.monthlyLimit - budget.spent);

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-gray-400">{budget.month}</p>
          <p className="text-2xl font-bold text-white">${budget.monthlyLimit.toFixed(2)}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(budget)}
            className="px-3 py-1 text-sm bg-primary hover:bg-primary/90 text-white rounded transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(budget._id)}
            className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Spent</p>
          <p className="text-sm font-semibold text-white">${budget.spent.toFixed(2)}</p>
        </div>
        <div className="w-full bg-dark-bg rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${getPercentageColor(percentage)} transition-all duration-300`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">{percentage}% of budget used</p>
          <p className={`text-xs font-medium ${remaining > 0 ? 'text-green-400' : 'text-red-400'}`}>
            ${remaining.toFixed(2)} remaining
          </p>
        </div>
      </div>
    </div>
  );
}
