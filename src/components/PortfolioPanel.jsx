import { BarChart3, Trash2 } from 'lucide-react';

export function PortfolioPanel({ portfolio, onClose, onRemove }) {
  return (
    <div className="side-panel portfolio-panel">
      <div className="panel-header-side">
        <h3><BarChart3 size={20} /> Portfolio</h3>
        <button onClick={onClose}>✕</button>
      </div>
      <div className="panel-content">
        {portfolio.length === 0 ? (
          <p className="empty-state">No portfolio items. Start tracking your investments.</p>
        ) : (
          <div className="portfolio-items">
            {portfolio.map(item => (
              <div key={item.name} className="portfolio-item">
                <div className="portfolio-info">
                  <span className="portfolio-name">{item.name}</span>
                  <span className="portfolio-date">{item.date}</span>
                </div>
                <div className="portfolio-perf">
                  <span className={`performance ${item.performance.startsWith('+') ? 'positive' : 'negative'}`}>
                    {item.performance}
                  </span>
                  <button onClick={() => onRemove(item.name)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
