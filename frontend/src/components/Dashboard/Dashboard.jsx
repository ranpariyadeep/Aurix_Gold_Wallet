import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useWallet } from '../../hooks/useWallet';
import { useToast } from '../../hooks/useToast';
import { transactionService } from '../../services/transactionService';
import { WalletCard } from './WalletCard';
import { TransactionForm } from './TransactionForm';
import { TransactionHistory } from './TransactionHistory';
import { Toast } from '../Common/Toast';
import './Dashboard.css';

export const Dashboard = () => {
  const { token } = useAuth();
  const { wallet, goldPrice, loading: walletLoading, refreshWallet } = useWallet();
  const { toasts, removeToast, success, error: toastError } = useToast();

  const [showBuyForm, setShowBuyForm] = useState(false);
  const [showSellForm, setShowSellForm] = useState(false);
  const [transactionLoading, setTransactionLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);

  const fetchHistory = async () => {
    try {
      setHistoryLoading(true);
      const data = await transactionService.getTransactionHistory(token, null, 1, 10);
      setTransactions(data.transactions || []);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchHistory();
    }
  }, [token]);

  const handleBuyGold = async (eurAmount) => {
    try {
      setTransactionLoading(true);
      await transactionService.buyGold(token, eurAmount);
      success('Gold purchased successfully!');
      setShowBuyForm(false);
      await refreshWallet();
      await fetchHistory();
    } catch (err) {
      const msg = err.errors?.length ? err.errors[0] : (err.message || 'Transaction failed');
      toastError(msg);
      await refreshWallet();
    } finally {
      setTransactionLoading(false);
    }
  };

  const handleSellGold = async (goldGrams) => {
    try {
      setTransactionLoading(true);
      await transactionService.sellGold(token, goldGrams);
      success('Gold sold successfully!');
      setShowSellForm(false);
      await refreshWallet();
      await fetchHistory();
    } catch (err) {
      const msg = err.errors?.length ? err.errors[0] : (err.message || 'Transaction failed');
      toastError(msg);
      await refreshWallet();
    } finally {
      setTransactionLoading(false);
    }
  };

  if (walletLoading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="dashboard">
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className="main-content">
        {wallet && (
          <WalletCard
            wallet={wallet}
            goldPrice={goldPrice}
            onBuyClick={() => setShowBuyForm(!showBuyForm)}
            onSellClick={() => setShowSellForm(!showSellForm)}
          />
        )}

        <div className="forms-grid">
          {showBuyForm && (
            <TransactionForm
              type="buy"
              wallet={wallet}
              currentPrice={goldPrice}
              onSubmit={handleBuyGold}
              loading={transactionLoading}
              onToastError={toastError}
            />
          )}

          {showSellForm && (
            <TransactionForm
              type="sell"
              wallet={wallet}
              currentPrice={goldPrice}
              onSubmit={handleSellGold}
              loading={transactionLoading}
              onToastError={toastError}
            />
          )}
        </div>

        <TransactionHistory
          transactions={transactions}
          loading={historyLoading}
        />
      </div>
    </div>
  );
};

export default Dashboard;
