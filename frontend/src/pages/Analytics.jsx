import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import LineChart from '../components/Charts/LineChart';
import PieChart from '../components/Charts/PieChart';
import { transactionAPI } from '../services/api';

export default function Analytics() {
  const [monthlyStats, setMonthlyStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const response = await transactionAPI.getMonthlyStats({ month: selectedMonth });
        setMonthlyStats(response.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch analytics');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [selectedMonth]);

  const categoryChartData = monthlyStats
    ? {
        labels: Object.keys(monthlyStats.categoryStats),
        datasets: [
          {
            label: 'Spending by Category',
            data: Object.values(monthlyStats.categoryStats),
            backgroundColor: [
              '#f97316',
              '#ec4899',
              '#a855f7',
              '#3b82f6',
              '#10b981',
              '#6b7280',
            ],
            borderColor: '#1e293b',
            borderWidth: 2,
          },
        ],
      }
    : null;

  const monthlyTrendData = monthlyStats
    ? {
        labels: ['Income', 'Expense'],
        datasets: [
          {
            label: 'Amount ($)',
            data: [monthlyStats.totalIncome, monthlyStats.totalExpense],
            borderColor: '#6366f1',
            backgroundColor: ['rgba(99, 102, 241, 0.1)', 'rgba(236, 72, 153, 0.1)'],
            borderWidth: 2,
            tension: 0.4,
          },
        ],
      }
    : null;

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <Navbar />

      <main className="lg:ml-64 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Analytics</h1>
              <p className="text-gray-400 mt-1">Analyze your spending patterns</p>
            </div>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 mx-auto mb-4 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              <p className="text-gray-400">Loading analytics...</p>
            </div>
          ) : monthlyStats ? (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                  <p className="text-sm text-gray-400 mb-2">Total Income</p>
                  <p className="text-2xl font-bold text-green-400">
                    ${monthlyStats.totalIncome.toFixed(2)}
                  </p>
                </div>
                <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                  <p className="text-sm text-gray-400 mb-2">Total Expense</p>
                  <p className="text-2xl font-bold text-red-400">
                    ${monthlyStats.totalExpense.toFixed(2)}
                  </p>
                </div>
                <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                  <p className="text-sm text-gray-400 mb-2">Net</p>
                  <p
                    className={`text-2xl font-bold ${
                      monthlyStats.totalIncome - monthlyStats.totalExpense >= 0
                        ? 'text-green-400'
                        : 'text-red-400'
                    }`}
                  >
                    ${(monthlyStats.totalIncome - monthlyStats.totalExpense).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Pie Chart */}
                {categoryChartData && Object.keys(monthlyStats.categoryStats).length > 0 && (
                  <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Spending by Category</h3>
                    <PieChart data={categoryChartData} />
                  </div>
                )}

                {/* Income vs Expense Chart */}
                {monthlyTrendData && (
                  <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Income vs Expense</h3>
                    <LineChart data={monthlyTrendData} />
                  </div>
                )}
              </div>

              {/* Category Breakdown Table */}
              {Object.keys(monthlyStats.categoryStats).length > 0 && (
                <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Category Breakdown</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-dark-border">
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-semibold text-gray-300">
                            Category
                          </th>
                          <th className="px-4 py-2 text-right text-sm font-semibold text-gray-300">
                            Amount
                          </th>
                          <th className="px-4 py-2 text-right text-sm font-semibold text-gray-300">
                            Percentage
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(monthlyStats.categoryStats).map(([category, amount]) => (
                          <tr key={category} className="border-b border-dark-border hover:bg-dark-bg">
                            <td className="px-4 py-2 text-sm text-white">{category}</td>
                            <td className="px-4 py-2 text-sm text-right font-medium text-primary">
                              ${amount.toFixed(2)}
                            </td>
                            <td className="px-4 py-2 text-sm text-right text-gray-400">
                              {(
                                (amount / monthlyStats.totalExpense) *
                                100
                              ).toFixed(1)}
                              %
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Transaction Count */}
              <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                <p className="text-gray-400">Total Transactions</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {monthlyStats.transactionCount}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-dark-card border border-dark-border rounded-lg p-12 text-center">
              <p className="text-gray-400">No data available for this month</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
