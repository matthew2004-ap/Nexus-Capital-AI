import { Heart, Trash2 } from 'lucide-react';

export function WatchlistPanel({ watchlist, onClose, onRemove }) {
  return (
    <div className="side-panel watchlist-panel">
      <div className="panel-header-side">
        <h3><Heart size={20} /> Watchlist</h3>
        <button onClick={onClose}>✕</button>
      </div>
      <div className="panel-content">
        {watchlist.length === 0 ? (
          <p className="empty-state">No items in watchlist. Add stocks to monitor.</p>
        ) : (
          <div className="watchlist-items">
            {watchlist.map(item => (
              <div key={item} className="watchlist-item">
                <span>{item}</span>
                <button onClick={() => onRemove(item)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
