import { TrendingUp, Heart, BarChart3, LayoutGrid } from 'lucide-react';

export function Header({
  watchlist,
  portfolio,
  showWatchlist,
  showPortfolio,
  setShowWatchlist,
  setShowPortfolio
}) {
  return (
    <div className="header">
      <div className="header-content">
        <div className="logo-section">
          <TrendingUp size={40} strokeWidth={2} />
          <div>
            <h1>CREDORA CAPITAL AI</h1>
            <p className="tagline">Advanced Financial Intelligence Platform</p>
          </div>
        </div>
        <div className="header-controls">
          <div className="control-buttons">
            <button
              className={`header-btn ${showWatchlist ? 'active' : ''}`}
              onClick={() => setShowWatchlist(!showWatchlist)}
            >
              <Heart size={18} />
              <span>Watchlist ({watchlist.length})</span>
            </button>
            <button
              className={`header-btn ${showPortfolio ? 'active' : ''}`}
              onClick={() => setShowPortfolio(!showPortfolio)}
            >
              <BarChart3 size={18} />
              <span>Portfolio ({portfolio.length})</span>
            </button>
            <button className="header-btn view-toggle">
              <LayoutGrid size={18} />
            </button>
          </div>
          <div className="status-badge">
            <div className="pulse" />
            <span>LIVE MARKET DATA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
