import './TransactionHistory.css';

export const TransactionHistory = ({ transactions, loading, error }) => {
  if (loading) {
    return (
      <div className="history-card">
        <h3>📜 Transaction History</h3>
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="history-card">
        <h3>📜 Transaction History</h3>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="history-card">
        <h3>📜 Transaction History</h3>
        <div className="empty-state">
          <p>No transactions yet</p>
          <span>Start trading gold today!</span>
        </div>
      </div>
    );
  }

  return (
    <div className="history-card">
      <h3>📜 Transaction History</h3>
      <div className="transaction-list">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-item">
            <div className="transaction-left">
              <div className="transaction-icon">
                {transaction.type === 'buy' ? '📈' : '📉'}
              </div>
              <div className="transaction-info">
                <div className="transaction-type">
                  {transaction.type === 'buy' ? 'Bought Gold' : 'Sold Gold'}
                </div>
                <div className="transaction-time">
                  {new Date(transaction.createdAt).toLocaleDateString()} 
                  {' ' + new Date(transaction.createdAt).toLocaleTimeString()}
                </div>
              </div>
            </div>

            <div className="transaction-right">
              <div className={`transaction-amount ${transaction.type}`}>
                {transaction.type === 'buy' ? '-' : '+'}€{transaction.amount.toFixed(2)}
              </div>
              <div className={`transaction-status ${transaction.status}`}>
                <span className="status-dot"></span>
                {transaction.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionHistory;
