import { Wallet, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { walletAddress, ethBalance, connectWallet, isConnecting, isMetaMaskAvailable } = useWallet();
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const copyAddress = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <nav className="sticky top-0 bg-dark-card border-b border-dark-border z-30">
      <div className="flex items-center justify-between px-6 py-4 ml-0 lg:ml-64">
        {/* Left section */}
        <div>
          <h2 className="text-xl font-semibold text-white">Welcome, {user?.name}</h2>
          <p className="text-sm text-gray-400">Manage your crypto expenses</p>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {/* ETH Balance */}
          {walletAddress && (
            <div className="hidden md:block px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-gray-400">ETH Balance</p>
              <p className="text-lg font-semibold text-primary">{parseFloat(ethBalance).toFixed(4)} ETH</p>
            </div>
          )}

          {/* Wallet Connection */}
          {walletAddress ? (
            <div className="flex items-center gap-2">
              <div
                onClick={copyAddress}
                className="px-4 py-2 bg-dark-border hover:bg-dark-border/50 rounded-lg cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2">
                  {copied ? (
                    <>
                      <Check size={16} className="text-green-500" />
                      <span className="text-sm text-green-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Wallet size={16} className="text-primary" />
                      <span className="text-sm text-gray-300">{formatAddress(walletAddress)}</span>
                      <Copy size={14} className="text-gray-400" />
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              disabled={isConnecting || !isMetaMaskAvailable}
              className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-gray-600 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Wallet size={18} />
              <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
