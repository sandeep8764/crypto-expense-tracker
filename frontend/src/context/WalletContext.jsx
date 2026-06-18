import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { connectWallet, getWalletBalance, setupWalletListener, isMetaMaskInstalled } from '../services/web3';
import { userAPI } from '../services/api';

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [ethBalance, setEthBalance] = useState('0');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false);

  useEffect(() => {
    setIsMetaMaskAvailable(isMetaMaskInstalled());
  }, []);

  const updateBalance = useCallback(async (address) => {
    try {
      const balance = await getWalletBalance(address);
      setEthBalance(balance);
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    }
  }, []);

  const connectUserWallet = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      if (!isMetaMaskAvailable) {
        throw new Error('MetaMask is not installed');
      }

      const address = await connectWallet();
      setWalletAddress(address);
      await updateBalance(address);

      // Save wallet to backend
      try {
        await userAPI.connectWallet({ walletAddress: address });
      } catch (err) {
        console.error('Failed to save wallet to backend:', err);
      }

      return address;
    } catch (err) {
      const message = err.message || 'Failed to connect wallet';
      setError(message);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setEthBalance('0');
    setError(null);
  };

  useEffect(() => {
    if (!isMetaMaskAvailable) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else {
        setWalletAddress(accounts[0]);
        updateBalance(accounts[0]);
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    const unsubscribe = setupWalletListener(handleAccountsChanged, handleChainChanged);

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [updateBalance, isMetaMaskAvailable]);

  const value = {
    walletAddress,
    ethBalance,
    isConnecting,
    error,
    isMetaMaskAvailable,
    connectWallet: connectUserWallet,
    disconnectWallet,
    updateBalance,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
