import { useEffect, useState } from 'react';
import { TrendingUp, Wallet, Target, DollarSign } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import DashboardCard from '../components/DashboardCard';
import TransactionTable from '../components/TransactionTable';
import { userAPI, transactionAPI } from '../services/api';

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setIsLoading(true);
        const response = await userAPI.getDashboard();
        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <Navbar />

      <main className="lg:ml-64">
        {error && (
          <div className="m-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
            {error}
          </div>
        )}

        {dashboard && (
          <div className="p-6 space-y-6">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <DashboardCard
                title="Total Spending"
                value={`$${dashboard.totalSpending.toFixed(2)}`}
                icon={TrendingUp}
                color="primary"
              />
              <DashboardCard
                title="ETH Balance"
                value={`${parseFloat(dashboard.ethBalance).toFixed(4)} ETH`}
                icon={Wallet}
                color="secondary"
              />
              <DashboardCard
                title="Budget Limit"
                value={`$${dashboard.budgetLimit.toFixed(2)}`}
                icon={Target}
                color="success"
              />
              <DashboardCard
                title="Remaining"
                value={`$${Math.max(0, dashboard.budgetLimit - dashboard.spent).toFixed(2)}`}
                icon={DollarSign}
                color="warning"
              />
            </div>

            {/* Budget Progress */}
            {dashboard.budgetLimit > 0 && (
              <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Monthly Budget Progress</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Spent vs Budget</p>
                    <p className="text-sm font-semibold text-white">
                      ${dashboard.spent.toFixed(2)} / ${dashboard.budgetLimit.toFixed(2)}
                    </p>
                  </div>
                  <div className="w-full bg-dark-bg rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        dashboard.spent > dashboard.budgetLimit
                          ? 'bg-red-500'
                          : dashboard.spent > dashboard.budgetLimit * 0.8
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{
                        width: `${Math.min((dashboard.spent / dashboard.budgetLimit) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    {Math.round((dashboard.spent / dashboard.budgetLimit) * 100)}% of budget used
                  </p>
                </div>
              </div>
            )}

            {/* Category Breakdown */}
            {Object.keys(dashboard.categorySpending).length > 0 && (
              <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Spending by Category</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(dashboard.categorySpending).map(([category, amount]) => (
                    <div key={category} className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                      <span className="text-gray-300">{category}</span>
                      <span className="font-semibold text-primary">${parseFloat(amount).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Transactions */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
              <TransactionTable transactions={dashboard.recentTransactions} onEdit={() => {}} onDelete={() => {}} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
