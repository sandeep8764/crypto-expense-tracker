import { ethers } from 'ethers';
import axios from 'axios';

const provider = new ethers.JsonRpcProvider(
  `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
);

export const getETHBalance = async (walletAddress) => {
  try {
    const balance = await provider.getBalance(walletAddress);
    return ethers.formatEther(balance);
  } catch (error) {
    console.error('Error fetching ETH balance:', error);
    throw new Error('Failed to fetch ETH balance');
  }
};

export const getETHPrice = async () => {
  try {
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd'
    );
    return response.data.ethereum.usd;
  } catch (error) {
    console.error('Error fetching ETH price:', error);
    throw new Error('Failed to fetch ETH price');
  }
};

export const validateWalletAddress = (address) => {
  return ethers.isAddress(address);
};

export const getTransactions = async (walletAddress) => {
  try {
    // This is a simplified example - in production, you'd use Alchemy SDK or The Graph
    const response = await axios.get(
      `https://api.etherscan.io/api?module=account&action=txlist&address=${walletAddress}&startblock=0&endblock=99999999&sort=desc`
    );
    
    if (response.data.status === '1') {
      return response.data.result.slice(0, 50); // Return last 50 transactions
    }
    return [];
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }
};
