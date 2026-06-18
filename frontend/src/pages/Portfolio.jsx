import { useEffect, useState } from 'react';
import { TrendingUp, Wallet } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import DashboardCard from '../components/DashboardCard';
import { useWallet } from '../context/WalletContext';

export default function Portfolio() {
  const { walletAddress, ethBalance } = useWallet();
  const [ethPrice, setEthPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEthPrice = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd'
        );
        const data = await response.json();
        setEthPrice(data.ethereum.usd);
      } catch (err) {
        setError('Failed to fetch ETH price');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEthPrice();
    const interval = setInterval(fetchEthPrice, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  const portfolioValue = parseFloat(ethBalance) * ethPrice;

  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar />
      <Navbar />

      <main className="lg:ml-64 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white">Portfolio</h1>
            <p className="text-gray-400 mt-1">View your cryptocurrency holdings</p>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
              {error}
            </div>
          )}

          {!walletAddress ? (
            <div className="bg-dark-card border border-dark-border rounded-lg p-12 text-center">
              <Wallet size={48} className="mx-auto text-gray-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Wallet Connected</h3>
              <p className="text-gray-400">
                Connect your MetaMask wallet to view your portfolio
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Portfolio Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="ETH Balance"
                  value={`${parseFloat(ethBalance).toFixed(4)} ETH`}
                  icon={Wallet}
                  color="primary"
                />
                <DashboardCard
                  title="ETH Price"
                  value={`$${ethPrice.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
                  subtitle="Current market price"
                  icon={TrendingUp}
                  color="secondary"
                />
                <DashboardCard
                  title="Portfolio Value"
                  value={`$${portfolioValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
                  subtitle="Total USD value"
                  color="success"
                />
              </div>

              {/* Wallet Details */}
              <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Wallet Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
                    <span className="text-gray-400">Wallet Address</span>
                    <code className="text-primary text-sm font-mono">{walletAddress}</code>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
                    <span className="text-gray-400">Network</span>
                    <span className="text-white font-medium">Ethereum Mainnet</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
                    <span className="text-gray-400">Balance</span>
                    <span className="text-white font-medium">{parseFloat(ethBalance).toFixed(8)} ETH</span>
                  </div>
                </div>
              </div>

              {/* Portfolio Holdings */}
              <div className="bg-dark-card border border-dark-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Holdings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
                    <div>
                      <p className="text-white font-medium">Ethereum (ETH)</p>
                      <p className="text-gray-400 text-sm">{parseFloat(ethBalance).toFixed(4)} ETH</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">
                        ${(parseFloat(ethBalance) * ethPrice).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {((parseFloat(ethBalance) * ethPrice) / portfolioValue * 100).toFixed(1)}% of portfolio
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Chart Info */}
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Price Information</h3>
                <p className="text-gray-300">
                  Current ETH price: <span className="text-primary font-semibold">${ethPrice.toLocaleString()}</span>
                </p>
                <p className="text-gray-400 text-sm mt-2">Prices updated every minute from CoinGecko</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
