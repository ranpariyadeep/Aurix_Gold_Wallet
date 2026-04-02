import { useState, useEffect, useCallback, useRef } from 'react';
import { walletService } from '../services/walletService';
import { useAuth } from './useAuth';

export const useWallet = () => {
  const { token } = useAuth();
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [goldPrice, setGoldPrice] = useState(0);
  const [priceHistory, setPriceHistory] = useState([]);
  const initialLoadDone = useRef(false);

  // Fetch wallet data
  const fetchWallet = useCallback(async (isInitial = false) => {
    if (!token) return;

    try {
      if (isInitial) setLoading(true);
      setError(null);
      console.log(`[HOOK] Fetching wallet...`);
      const data = await walletService.getWalletSummary(token);
      console.log(`[HOOK] Wallet data received:`, data);
      setWallet(data.summary);
      setGoldPrice(data.currentPrice);
      setPriceHistory(data.priceHistory || []);
    } catch (err) {
      console.error(`[HOOK] Error fetching wallet:`, err);
      setError(err.message);
    } finally {
      if (isInitial) setLoading(false);
    }
  }, [token]);

  // Refresh wallet (silent, no loading spinner)
  const refreshWallet = useCallback(() => {
    fetchWallet(false);
  }, [fetchWallet]);

  // Fetch on mount
  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      fetchWallet(true);
    }
    const interval = setInterval(() => fetchWallet(false), 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [fetchWallet]);

  return {
    wallet,
    goldPrice,
    priceHistory,
    loading,
    error,
    refreshWallet,
  };
};

export default useWallet;
