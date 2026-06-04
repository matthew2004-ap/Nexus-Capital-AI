export function QuickAccessPanel({
  analyticsHistory,
  watchlist,
  onHistoryItemClick
}) {
  if (analyticsHistory.length === 0 && watchlist.length === 0) return null;

  return (
    <div className="quick-access-panel">
      <div className="quick-access-content">
        {analyticsHistory.length > 0 && (
          <div className="quick-section">
            <h4>📊 Recent Analysis</h4>
            <div className="quick-items">
              {analyticsHistory.slice(0, 3).map(item => (
                <div
                  key={item.id}
                  className="quick-item"
                  onClick={() => onHistoryItemClick(item)}
                >
                  <span className="quick-label">{item.service}</span>
                  <span className="quick-ticker">{item.input}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {watchlist.length > 0 && (
          <div className="quick-section">
            <h4>⭐ Top Watchlist</h4>
            <div className="quick-items">
              {watchlist.slice(0, 3).map(item => (
                <div key={item} className="quick-item ticker-item">
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
