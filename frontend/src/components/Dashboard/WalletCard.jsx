import './WalletCard.css';

export const WalletCard = ({ wallet, goldPrice, onBuyClick, onSellClick }) => {
  const totalValue = wallet?.totalValue != null ? wallet.totalValue : (wallet?.eurBalance || 0) + (wallet?.currentPortfolioValue || 0);
  const goldBalanceGrams = wallet?.goldBalance || 0;
  const eurBalance = wallet?.eurBalance || 0;

  return (
    <div className="wallet-card">
      <div className="wallet-card-header">
        <span>💰 Wallet Value</span>
        <span className="wallet-last-updated">Last updated: {new Date().toLocaleTimeString()}</span>
      </div>

      <div className="wallet-card-content">
        <div className="balance-item">
          <div className="balance-label">Wallet Balance (EUR)</div>
          <div className="balance-value">€{eurBalance.toFixed(2)}</div>
          <div className="balance-subtext">Available EUR after trades</div>
        </div>

        <div className="balance-item">
          <div className="balance-label">Total Wallet Value</div>
          <div className="balance-value">€{totalValue.toFixed(2)}</div>
          <div className="balance-subtext">Total in EUR (wallet + gold)</div>
        </div>

        <div className="balance-item">
          <div className="balance-label">Gold Holdings</div>
          <div className="balance-value">{goldBalanceGrams.toFixed(4)} g</div>
          <div className="balance-subtext">≈ €{(goldBalanceGrams * goldPrice).toFixed(2)}</div>
        </div>

        <div className="balance-item margin-item">
          <div className="balance-label">Spot Price</div>
          <div className="balance-value">€{goldPrice.toFixed(2)} / g</div>
          <div className="balance-subtext">Live spot gold price</div>
        </div>
      </div>

      <div className="wallet-card-actions">
        <button className="btn btn-primary btn-lg btn-full" onClick={onBuyClick}>
          Buy Gold
        </button>
        <button className="btn btn-outline btn-lg btn-full" onClick={onSellClick}>
          Sell Gold
        </button>
      </div>
    </div>
  );
};

export default WalletCard;
