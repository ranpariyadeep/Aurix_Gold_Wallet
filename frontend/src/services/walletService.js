import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const walletService = {
  // Get wallet balance
  getWalletBalance: async (token) => {
    try {
      const response = await apiClient.get('/wallet/balance', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch wallet' };
    }
  },

  // Get wallet summary
  getWalletSummary: async (token) => {
    try {
      const response = await apiClient.get('/wallet/summary', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch wallet summary' };
    }
  },

  // Get price info (authenticated)
  getPriceInfo: async (token) => {
    try {
      const response = await apiClient.get('/wallet/price', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch price info' };
    }
  },

  // Get public price info (no auth required)
  getPublicPrice: async () => {
    try {
      const response = await apiClient.get('/wallet/public/price');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch public price info' };
    }
  },
};

export default walletService;
