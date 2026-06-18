import { ethers } from 'ethers';

export const connectWallet = async () => {
  try {
    if (!window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    });

    return accounts[0];
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getWalletBalance = async (address) => {
  try {
    if (!window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const balance = await provider.getBalance(address);
    return ethers.formatEther(balance);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getChainId = async () => {
  try {
    if (!window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    const chainId = await window.ethereum.request({
      method: 'eth_chainId',
    });

    return parseInt(chainId, 16);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const switchNetwork = async (chainId) => {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: `0x${chainId.toString(16)}` }],
    });
  } catch (error) {
    if (error.code === 4902) {
      throw new Error('Network not added to MetaMask');
    }
    throw new Error(error.message);
  }
};

export const isMetaMaskInstalled = () => {
  return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
};

export const setupWalletListener = (onAccountsChanged, onChainChanged) => {
  if (!window.ethereum) return;

  window.ethereum.on('accountsChanged', onAccountsChanged);
  window.ethereum.on('chainChanged', onChainChanged);

  return () => {
    window.ethereum.removeListener('accountsChanged', onAccountsChanged);
    window.ethereum.removeListener('chainChanged', onChainChanged);
  };
};
