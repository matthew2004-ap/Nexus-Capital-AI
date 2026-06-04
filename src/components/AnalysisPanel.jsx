import { Loader2, AlertCircle, Download, ArrowUpRight, Heart, Plus, Activity } from 'lucide-react';

export function AnalysisPanel({
  activeService,
  inputData,
  setInputData,
  loading,
  error,
  analysis,
  analyzeWithAI,
  addToWatchlist,
  addToPortfolio,
  exportAnalysis,
  parseAnalysisToSections
}) {
  return (
    <div className="analysis-panel">
      <div className="panel-header" style={{ borderLeftColor: activeService.color }}>
        <h2>{activeService.name}</h2>
        <p>{activeService.description}</p>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          placeholder={activeService.placeholder}
          onKeyPress={(e) => e.key === 'Enter' && analyzeWithAI(activeService)}
          disabled={loading}
        />
        <div className="button-group">
          <button
            onClick={() => analyzeWithAI(activeService)}
            disabled={loading || !inputData.trim()}
            style={{ background: activeService.color }}
            className="primary-btn"
          >
            {loading ? (
              <>
                <Loader2 className="spinner" size={20} />
                Analyzing...
              </>
            ) : (
              <>
                <ArrowUpRight size={20} />
                Analyze
              </>
            )}
          </button>
          <div className="quick-actions">
            <button
              onClick={addToWatchlist}
              disabled={!inputData.trim()}
              className="action-btn"
              title="Add to watchlist"
            >
              <Heart size={18} />
            </button>
            <button
              onClick={addToPortfolio}
              disabled={!inputData.trim()}
              className="action-btn"
              title="Add to portfolio"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {analysis && (
        <div className="results-section">
          <div className="results-header">
            <div className="header-left">
              <div className="report-badge">ANALYSIS REPORT</div>
              <h3>Professional Market Analysis</h3>
              <p className="timestamp">Generated: {analysis.timestamp}</p>
            </div>
            <div className="header-actions">
              <button className="export-btn" onClick={exportAnalysis} title="Export analysis">
                <Download size={18} />
                <span>Export</span>
              </button>
              <div className="service-tag" style={{ background: analysis.color + '20', color: analysis.color, border: `1px solid ${analysis.color}40` }}>
                <Activity size={14} />
                {analysis.service}
              </div>
            </div>
          </div>
          
          <div className="analysis-grid">
            {parseAnalysisToSections(analysis.result).map((section, idx) => (
              <div key={idx} className="analysis-card" style={{ borderTopColor: analysis.color }}>
                <div className="card-header">
                  <div className="section-number" style={{ background: analysis.color + '20', color: analysis.color }}>
                    {idx + 1}
                  </div>
                  <h4>{section.title}</h4>
                </div>
                <div className="card-content">
                  {section.metrics && section.metrics.length > 0 && (
                    <div className="metrics-row">
                      {section.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="metric-box">
                          <span className="metric-label">{metric.label}</span>
                          <span className={`metric-value ${metric.trend}`}>
                            {metric.trend === 'positive' && <ArrowUpRight size={16} />}
                            {metric.trend === 'negative' && <ArrowUpRight size={16} style={{ transform: 'rotate(180deg)' }} />}
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="section-text">
                    {section.content.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                  {section.highlights && section.highlights.length > 0 && (
                    <div className="highlights">
                      {section.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="highlight-item" style={{ borderLeftColor: analysis.color }}>
                          <AlertCircle size={14} style={{ color: analysis.color }} />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="report-footer">
            <div className="disclaimer">
              <AlertCircle size={16} />
              <span>This analysis is AI-generated and for informational purposes only. Not financial advice. Always conduct your own research.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
