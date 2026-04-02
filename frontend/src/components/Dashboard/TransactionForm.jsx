import { useState } from 'react';
import './TransactionForm.css';

export const TransactionForm = ({ type, wallet, currentPrice, onSubmit, loading, onToastError }) => {
  const [amount, setAmount] = useState('');
  const [preview, setPreview] = useState(null);

  const isBuy = type === 'buy';
  const minBalance = isBuy ? wallet?.eurBalance : wallet?.goldBalance;
  
  // Calculate the actual price user will pay/receive
  const transactionPrice = isBuy ? currentPrice * 1.01 : currentPrice * 0.99;
  const priceLabel = isBuy ? 'Buy Price' : 'Sell Price';

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);

    if (value && !isNaN(value) && parseFloat(value) > 0) {
      if (isBuy) {
        const goldGrams = parseFloat(value) / transactionPrice;
        setPreview({
          goldGrams: goldGrams.toFixed(8),
          eurAmount: parseFloat(value).toFixed(2),
          transactionPrice: transactionPrice.toFixed(2),
        });
      } else {
        const eurAmount = parseFloat(value) * transactionPrice;
        setPreview({
          goldGrams: parseFloat(value).toFixed(8),
          eurAmount: eurAmount.toFixed(2),
          transactionPrice: transactionPrice.toFixed(2),
        });
      }
    } else {
      setPreview(null);
    }
  };

  const handleQuickAmount = (quickValue) => {
    setAmount(quickValue.toString());
    handleAmountChange({ target: { value: quickValue.toString() } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);

    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      onToastError('Please enter a valid amount');
      return;
    }

    const tolerance = isBuy ? 0.01 : 0.001;
    if (parsedAmount - minBalance > tolerance) {
      onToastError(`Insufficient ${isBuy ? 'EUR' : 'Gold'} balance`);
      return;
    }

    await onSubmit(parsedAmount);
    setAmount('');
    setPreview(null);
  };

  return (
    <div className="transaction-form-card paytm-style">
      <div className="form-header paytm-header">
        <div className="price-display">
          <span className="price-label">{isBuy ? '💰 Buy Gold' : '📉 Sell Gold'}</span>
          <div className="price-info">
            <span className="price-title">{priceLabel}</span>
            <span className="price-value">€{transactionPrice.toFixed(2)}/g</span>
          </div>
        </div>
        <p className="available-balance">
          Available: {minBalance?.toFixed(isBuy ? 2 : 8)} {isBuy ? 'EUR' : 'grams'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <label className="form-label">
            {isBuy ? 'Amount (EUR)' : 'Amount (Gold in grams)'}
          </label>
          <div className="input-with-currency">
            <input
              type="number"
              className="form-input"
              placeholder={isBuy ? 'Enter amount in EUR' : 'Enter grams'}
              value={amount}
              onChange={handleAmountChange}
              min="0.00000001"
              step="any"
              disabled={loading}
            />
            <span className="currency-label">{isBuy ? '€' : 'g'}</span>
          </div>
        </div>

        {/* Quick amount buttons for Buy */}
        {isBuy && (
          <div className="quick-amounts">
            <button
              type="button"
              className="quick-btn"
              onClick={() => handleQuickAmount(100)}
              disabled={loading}
            >
              €100
            </button>
            <button
              type="button"
              className="quick-btn"
              onClick={() => handleQuickAmount(500)}
              disabled={loading}
            >
              €500
            </button>
            <button
              type="button"
              className="quick-btn"
              onClick={() => handleQuickAmount(1000)}
              disabled={loading}
            >
              €1000
            </button>
          </div>
        )}

        {/* Sell All button for Sell */}
        {!isBuy && minBalance > 0 && (
          <button
            type="button"
            className="sell-all-btn"
            onClick={() => {
              const allAmount = minBalance.toString();
              setAmount(allAmount);
              handleAmountChange({ target: { value: allAmount } });
            }}
            disabled={loading}
          >
            Sell All ({minBalance.toFixed(8)}g)
          </button>
        )}

        {preview && (
          <div className="preview-section">
            <div className="preview-row">
              <span className="preview-label">{isBuy ? 'You will get' : 'You will receive'}</span>
              <span className="preview-value">{preview.goldGrams} g</span>
            </div>
            {!isBuy && (
              <div className="preview-row">
                <span className="preview-label">Amount</span>
                <span className="preview-value">€{preview.eurAmount}</span>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          className={`btn btn-full btn-lg ${isBuy ? 'btn-success' : 'btn-primary'} submit-btn`}
          disabled={loading || !amount}
        >
          {loading ? 'Processing...' : isBuy ? 'Buy Gold' : 'Sell Gold'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
