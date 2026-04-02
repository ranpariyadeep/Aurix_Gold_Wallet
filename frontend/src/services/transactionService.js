import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const transactionService = {
  // Buy gold
  buyGold: async (token, eurAmount) => {
    try {
      const response = await apiClient.post(
        '/transactions/buy',
        JSON.stringify({ eurAmount }),
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Transaction failed' };
    }
  },

  // Sell gold
  sellGold: async (token, goldGrams) => {
    try {
      const response = await apiClient.post(
        '/transactions/sell',
        JSON.stringify({ goldGrams }),
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Transaction failed' };
    }
  },

  // Get transaction history
  getTransactionHistory: async (token, type = null, page = 1, limit = 20) => {
    try {
      let url = `/transactions/history?page=${page}&limit=${limit}`;
      if (type) url += `&type=${type}`;

      const response = await apiClient.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch history' };
    }
  },

  // Get transaction details
  getTransactionDetails: async (token, transactionId) => {
    try {
      const response = await apiClient.get(`/transactions/${transactionId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch transaction' };
    }
  },

  // Get transaction stats
  getTransactionStats: async (token) => {
    try {
      const response = await apiClient.get('/transactions/stats/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch statistics' };
    }
  },
};

export default transactionService;
