import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { walletService } from '../services/walletService';
import './LandingPage.css';

const features = [
  {
    icon: '⚡',
    title: 'Instant Transactions',
    desc: 'Buy or sell gold in seconds. No delays, no paperwork.',
  },
  {
    icon: '🔒',
    title: 'Bank-Grade Security',
    desc: 'JWT-secured accounts with encrypted wallets and safe storage.',
  },
  {
    icon: '📊',
    title: 'Live Market Rates',
    desc: 'Real-time gold prices updated continuously from global markets.',
  },
  {
    icon: '💸',
    title: 'Zero Hidden Fees',
    desc: 'Transparent 1% spread. No surprises, no extra charges.',
  },
  {
    icon: '📱',
    title: 'Track Everything',
    desc: 'Full transaction history with price and timestamp for every trade.',
  },
  {
    icon: '🏦',
    title: 'Digital Gold Wallet',
    desc: 'Start with €1000. Hold gold in grams, convert anytime.',
  },
];

const steps = [
  { num: '01', title: 'Create Account', desc: 'Sign up in under 60 seconds with just your email.' },
  { num: '02', title: 'Fund Your Wallet', desc: 'You start with €1000 EUR in your Aurix wallet.' },
  { num: '03', title: 'Buy Gold', desc: 'Convert EUR to gold at the live spot rate instantly.' },
  { num: '04', title: 'Sell Anytime', desc: 'Cash out your gold back to EUR whenever you want.' },
];

export const LandingPage = () => {
  const navigate = useNavigate();
  const [priceData, setPriceData] = useState(null);
  const [priceLoading, setPriceLoading] = useState(true);

  useEffect(() => {
    walletService.getPublicPrice()
      .then(setPriceData)
      .catch(() => {})
      .finally(() => setPriceLoading(false));
  }, []);

  const spot = priceData?.currentPrice;

  return (
    <div className="lp">

      {/* ── HERO ── */}
      <section className="lp-hero">
        <div className="lp-hero-inner">
          <div className="lp-hero-text">
            <div className="lp-badge">✦ Digital Gold Platform</div>
            <h1 className="lp-hero-title">
              Buy &amp; Sell Gold<br />
              <span className="lp-hero-accent">In Seconds.</span>
            </h1>
            <p className="lp-hero-sub">
              Aurix lets you invest in real gold digitally — secure wallet,
              live rates, instant settlement. Your gold, your rules.
            </p>
            <div className="lp-hero-actions">
              <button className="lp-btn-primary" onClick={() => navigate('/register')}>
                Get Started Free
              </button>
              <button className="lp-btn-ghost" onClick={() => navigate('/login')}>
                Sign In
              </button>
            </div>
            <p className="lp-hero-note">No card required · Starts with €1,000 wallet</p>
          </div>

          <div className="lp-price-card">
            <div className="lp-price-card-header">
              <span className="lp-live-dot" />
              <span>Live Gold Price</span>
            </div>

            {priceLoading && <div className="lp-price-skeleton" />}

            {!priceLoading && spot && (
              <>
                <div className="lp-price-main">
                  €{spot.toFixed(2)}
                  <span className="lp-price-unit"> / gram</span>
                </div>
                <div className="lp-price-rows">
                  <div className="lp-price-row">
                    <span>Spot Rate</span>
                    <strong>€{spot.toFixed(2)}</strong>
                  </div>
                  <div className="lp-price-row lp-price-buy">
                    <span>Buy Price</span>
                    <strong>€{(spot * 1.01).toFixed(2)}</strong>
                  </div>
                  <div className="lp-price-row lp-price-sell">
                    <span>Sell Price</span>
                    <strong>€{(spot * 0.99).toFixed(2)}</strong>
                  </div>
                </div>
                <button className="lp-btn-primary lp-btn-full" onClick={() => navigate('/register')}>
                  Start Trading
                </button>
              </>
            )}

            {!priceLoading && !spot && (
              <p className="lp-price-error">Market data unavailable</p>
            )}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="lp-stats">
        <div className="lp-stats-inner">
          <div className="lp-stat">
            <span className="lp-stat-num">10,000+</span>
            <span className="lp-stat-label">Active Users</span>
          </div>
          <div className="lp-stat-divider" />
          <div className="lp-stat">
            <span className="lp-stat-num">€50M+</span>
            <span className="lp-stat-label">Gold Traded</span>
          </div>
          <div className="lp-stat-divider" />
          <div className="lp-stat">
            <span className="lp-stat-num">99.9%</span>
            <span className="lp-stat-label">Uptime</span>
          </div>
          <div className="lp-stat-divider" />
          <div className="lp-stat">
            <span className="lp-stat-num">&lt; 1s</span>
            <span className="lp-stat-label">Settlement Time</span>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="lp-section">
        <div className="lp-section-inner">
          <p className="lp-section-label">Why Aurix</p>
          <h2 className="lp-section-title">Everything you need to invest in gold</h2>
          <div className="lp-features-grid">
            {features.map((f) => (
              <div className="lp-feature-card" key={f.title}>
                <div className="lp-feature-icon">{f.icon}</div>
                <h3 className="lp-feature-title">{f.title}</h3>
                <p className="lp-feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="lp-section lp-section-dark">
        <div className="lp-section-inner">
          <p className="lp-section-label lp-label-light">How It Works</p>
          <h2 className="lp-section-title lp-title-light">Start trading in 4 simple steps</h2>
          <div className="lp-steps">
            {steps.map((s, i) => (
              <div className="lp-step" key={s.num}>
                <div className="lp-step-num">{s.num}</div>
                <div className="lp-step-body">
                  <h3 className="lp-step-title">{s.title}</h3>
                  <p className="lp-step-desc">{s.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="lp-step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="lp-cta">
        <div className="lp-cta-inner">
          <h2 className="lp-cta-title">Ready to start investing in gold?</h2>
          <p className="lp-cta-sub">Join thousands of users trading digital gold securely on Aurix.</p>
          <div className="lp-cta-actions">
            <button className="lp-btn-primary lp-btn-lg" onClick={() => navigate('/register')}>
              Create Free Account
            </button>
            <button className="lp-btn-outline-white lp-btn-lg" onClick={() => navigate('/login')}>
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <span className="lp-footer-brand">✦ Aurix</span>
          <span className="lp-footer-copy">© 2026 Aurix Gold Wallet. All rights reserved.</span>
          <div className="lp-footer-links">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
