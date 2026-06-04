import React, { useState } from 'react';
import { TrendingUp, BarChart3, Shield, Activity, GitCompare, Newspaper, ArrowUpRight, ArrowDownRight, Loader2, AlertCircle, Download, Heart, Trash2, Plus, Settings, LayoutGrid, List, Calendar, Filter } from 'lucide-react';

const FinancialMarketplace = () => {
  const [activeService, setActiveService] = useState(null);
  const [inputData, setInputData] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [watchlist, setWatchlist] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [analyticsHistory, setAnalyticsHistory] = useState([]);
  const [dateRange, setDateRange] = useState('7d');

  const services = [
    {
      id: 'stock-forecast',
      name: 'Stock Trend Forecaster',
      icon: TrendingUp,
      description: 'AI-powered analysis and price trend predictions',
      placeholder: 'Enter stock ticker (e.g., AAPL, TSLA, NVDA)',
      color: '#00ff88',
      prompt: (ticker) => `Analyze ${ticker} stock. Provide: 1) Current price and recent performance 2) Key technical indicators 3) Short-term trend forecast (1-3 months) 4) Key risk factors 5) Investment outlook. Use web search for latest data.`
    },
    {
      id: 'market-sentiment',
      name: 'Market Sentiment AI',
      icon: Activity,
      description: 'Real-time sentiment analysis from news and social data',
      placeholder: 'Enter company or market sector',
      color: '#4d9eff',
      prompt: (input) => `Analyze current market sentiment for ${input}. Include: 1) Overall sentiment score 2) Recent news impact 3) Social media trends 4) Institutional sentiment 5) Sentiment-based trading outlook. Use web search.`
    },
    {
      id: 'portfolio-risk',
      name: 'Portfolio Risk Analyzer',
      icon: Shield,
      description: 'Comprehensive risk assessment and optimization',
      placeholder: 'Enter portfolio (e.g., 40% AAPL, 30% GOOGL, 30% MSFT)',
      color: '#ff4d4d',
      prompt: (portfolio) => `Analyze this portfolio: ${portfolio}. Provide: 1) Risk level assessment 2) Diversification score 3) Correlation analysis 4) Volatility metrics 5) Optimization suggestions 6) Hedging strategies.`
    },
    {
      id: 'technical-indicators',
      name: 'Technical Indicators Pro',
      icon: BarChart3,
      description: 'Advanced technical analysis and chart patterns',
      placeholder: 'Enter stock ticker for technical analysis',
      color: '#ffaa00',
      prompt: (ticker) => `Perform technical analysis on ${ticker}. Include: 1) RSI, MACD, Moving Averages 2) Support/Resistance levels 3) Chart patterns 4) Volume analysis 5) Buy/Sell signals 6) Technical outlook. Use web search.`
    },
    {
      id: 'comparative-analysis',
      name: 'Comparative Analysis',
      icon: GitCompare,
      description: 'Head-to-head comparison of stocks or sectors',
      placeholder: 'Compare stocks (e.g., AAPL vs MSFT vs GOOGL)',
      color: '#b84dff',
      prompt: (comparison) => `Compare: ${comparison}. Analyze: 1) Financial metrics comparison 2) Growth rates 3) Valuation multiples 4) Market position 5) Risk/reward profile 6) Investment recommendation. Use web search.`
    },
    {
      id: 'news-impact',
      name: 'News Impact Analyzer',
      icon: Newspaper,
      description: 'AI analysis of news events on market movements',
      placeholder: 'Enter company or event',
      color: '#00ddff',
      prompt: (event) => `Analyze news impact for ${event}. Cover: 1) Recent major news events 2) Historical price impact 3) Market reaction analysis 4) Future implications 5) Trading strategy. Use web search for latest news.`
    }
  ];

  const analyzeWithAI = async (service) => {
    if (!inputData.trim()) {
      setError('Please enter valid input');
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: service.prompt(inputData)
            }
          ],
          tools: [
            {
              type: 'web_search_20250305',
              name: 'web_search'
            }
          ]
        })
      });

      const data = await response.json();
      
      const fullResponse = data.content
        .filter(item => item.type === 'text')
        .map(item => item.text)
        .join('\n\n');

      const newAnalysis = {
        service: service.name,
        result: fullResponse,
        timestamp: new Date().toLocaleString(),
        color: service.color
      };

      setAnalysis(newAnalysis);
      
      // Save to history
      const historyItem = {
        id: Date.now(),
        service: service.name,
        input: inputData,
        timestamp: new Date().toLocaleString(),
        summary: fullResponse.substring(0, 150) + '...',
        fullResult: fullResponse
      };
      setAnalyticsHistory([historyItem, ...analyticsHistory.slice(0, 9)]);
    } catch (err) {
      setError(`Analysis failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlist = () => {
    if (inputData && !watchlist.includes(inputData.toUpperCase())) {
      setWatchlist([...watchlist, inputData.toUpperCase()]);
    }
  };

  const removeFromWatchlist = (item) => {
    setWatchlist(watchlist.filter(w => w !== item));
  };

  const addToPortfolio = () => {
    if (inputData && !portfolio.some(p => p.name === inputData)) {
      setPortfolio([...portfolio, { name: inputData, date: new Date().toLocaleDateString(), performance: '+2.5%' }]);
    }
  };

  const removeFromPortfolio = (item) => {
    setPortfolio(portfolio.filter(p => p.name !== item));
  };

  const exportAnalysis = () => {
    if (!analysis) return;
    
    const csvContent = `
NEXUS CAPITAL AI - FINANCIAL ANALYSIS EXPORT
Generated: ${analysis.timestamp}
Service: ${analysis.service}

${analysis.result}

---
Disclaimer: This analysis is AI-generated for informational purposes only.
Not financial advice. Always conduct your own research.
    `.trim();
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const saveToHistory = () => {
    if (analysis) {
      const historyItem = {
        id: Date.now(),
        service: analysis.service,
        input: inputData,
        timestamp: analysis.timestamp,
        summary: analysis.result.substring(0, 150) + '...'
      };
      setAnalyticsHistory([historyItem, ...analyticsHistory.slice(0, 9)]);
    }
  };

  const parseAnalysisToSections = (text) => {
    const sections = [];
    const lines = text.split('\n').filter(line => line.trim());
    
    let currentSection = null;
    
    lines.forEach(line => {
      const trimmed = line.trim();
      
      // Detect section headers (numbered or with colons)
      const headerMatch = trimmed.match(/^(\d+\.|[A-Z][^:]+:|\*\*[^*]+\*\*)/);
      
      if (headerMatch || trimmed.length < 100 && (trimmed.endsWith(':') || /^\d+\./.test(trimmed))) {
        if (currentSection) sections.push(currentSection);
        
        currentSection = {
          title: trimmed.replace(/^\d+\.\s*|\*\*|\:$/g, '').trim(),
          content: [],
          metrics: [],
          highlights: []
        };
      } else if (currentSection) {
        // Extract metrics (numbers with %, $, or specific keywords)
        const metricPatterns = [
          /(\w+(?:\s+\w+)*?):\s*(\$?[\d,]+\.?\d*%?)/g,
          /(Price|Volume|Market Cap|P\/E|ROE|Debt|Revenue|Growth):\s*(\$?[\d,]+\.?\d*%?)/gi
        ];
        
        let hasMetrics = false;
        metricPatterns.forEach(pattern => {
          let match;
          while ((match = pattern.exec(trimmed)) !== null) {
            hasMetrics = true;
            const value = match[2];
            let trend = 'neutral';
            if (value.includes('%')) {
              const num = parseFloat(value);
              trend = num > 0 ? 'positive' : num < 0 ? 'negative' : 'neutral';
            }
            currentSection.metrics.push({
              label: match[1].trim(),
              value: value,
              trend: trend
            });
          }
        });
        
        // Check for highlights (strong indicators, warnings, key points)
        if (trimmed.match(/\b(risk|warning|caution|important|key|critical|note|bullish|bearish)\b/i) && trimmed.length < 150) {
          currentSection.highlights.push(trimmed.replace(/^[-•*]\s*/, ''));
        } else if (!hasMetrics) {
          currentSection.content.push(trimmed.replace(/^[-•*]\s*/, ''));
        }
      }
    });
    
    if (currentSection) sections.push(currentSection);
    
    // If no sections detected, create a general overview
    if (sections.length === 0) {
      sections.push({
        title: 'Market Analysis Overview',
        content: lines,
        metrics: [],
        highlights: []
      });
    }
    
    return sections;
  };

  const ServiceCard = ({ service }) => {
    const Icon = service.icon;
    const isActive = activeService?.id === service.id;

    return (
      <div
        onClick={() => {
          setActiveService(service);
          setAnalysis(null);
          setInputData('');
          setError(null);
        }}
        className="service-card"
        style={{
          borderColor: isActive ? service.color : 'rgba(255,255,255,0.1)',
          boxShadow: isActive ? `0 0 30px ${service.color}40` : 'none'
        }}
      >
        <div className="service-icon" style={{ color: service.color }}>
          <Icon size={32} strokeWidth={1.5} />
        </div>
        <h3 style={{ color: service.color }}>{service.name}</h3>
        <p>{service.description}</p>
        {isActive && (
          <div className="active-indicator" style={{ background: service.color }} />
        )}
      </div>
    );
  };

  return (
    <div className="marketplace">
      <div className="header">
        <div className="header-content">
          <div className="logo-section">
            <TrendingUp size={40} strokeWidth={2} />
            <div>
              <h1>NEXUS CAPITAL AI</h1>
              <p className="tagline">Advanced Financial Intelligence Platform</p>
            </div>
          </div>
          <div className="header-controls">
            <div className="control-buttons">
              <button className={`header-btn ${showWatchlist ? 'active' : ''}`} onClick={() => setShowWatchlist(!showWatchlist)}>
                <Heart size={18} />
                <span>Watchlist ({watchlist.length})</span>
              </button>
              <button className={`header-btn ${showPortfolio ? 'active' : ''}`} onClick={() => setShowPortfolio(!showPortfolio)}>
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

      {/* Quick Access Panel */}
      <div className="quick-access-panel">
        <div className="quick-access-content">
          {analyticsHistory.length > 0 && (
            <div className="quick-section">
              <h4>📊 Recent Analysis</h4>
              <div className="quick-items">
                {analyticsHistory.slice(0, 3).map(item => (
                  <div key={item.id} className="quick-item" onClick={() => {
                    setInputData(item.input);
                    setAnalysis({
                      service: item.service,
                      result: item.fullResult,
                      timestamp: item.timestamp,
                      color: '#4d9eff'
                    });
                  }}>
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

      {/* Watchlist Panel */}
      {showWatchlist && (
        <div className="side-panel watchlist-panel">
          <div className="panel-header-side">
            <h3><Heart size={20} /> Watchlist</h3>
            <button onClick={() => setShowWatchlist(false)}>✕</button>
          </div>
          <div className="panel-content">
            {watchlist.length === 0 ? (
              <p className="empty-state">No items in watchlist. Add stocks to monitor.</p>
            ) : (
              <div className="watchlist-items">
                {watchlist.map(item => (
                  <div key={item} className="watchlist-item">
                    <span>{item}</span>
                    <button onClick={() => removeFromWatchlist(item)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Portfolio Panel */}
      {showPortfolio && (
        <div className="side-panel portfolio-panel">
          <div className="panel-header-side">
            <h3><BarChart3 size={20} /> Portfolio</h3>
            <button onClick={() => setShowPortfolio(false)}>✕</button>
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
                      <span className="performance positive">{item.performance}</span>
                      <button onClick={() => removeFromPortfolio(item.name)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="services-grid">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {activeService && (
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
                                {metric.trend === 'negative' && <ArrowDownRight size={16} />}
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
      )}

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .marketplace {
          min-height: 100vh;
          background: #0a0e1a;
          color: #fff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          padding: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(0, 255, 136, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(77, 158, 255, 0.03) 0%, transparent 50%);
        }

        .header {
          background: rgba(15, 20, 35, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-section {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .logo-section svg {
          color: #00ff88;
          filter: drop-shadow(0 0 20px rgba(0, 255, 136, 0.5));
        }

        h1 {
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #00ff88, #4d9eff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.25rem;
        }

        .tagline {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.6);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          background: rgba(0, 255, 136, 0.1);
          border: 1px solid rgba(0, 255, 136, 0.3);
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .pulse {
          width: 8px;
          height: 8px;
          background: #00ff88;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.2);
          }
        }

        .services-grid {
          max-width: 1400px;
          margin: 3rem auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background: rgba(15, 20, 35, 0.6);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .service-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent, currentColor, transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .service-card:hover::before {
          opacity: 0.5;
        }

        .service-icon {
          margin-bottom: 1.5rem;
        }

        .service-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
          letter-spacing: 0.5px;
        }

        .service-card p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .active-indicator {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          animation: glow 1.5s infinite;
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 10px currentColor;
          }
          50% {
            box-shadow: 0 0 20px currentColor;
          }
        }

        .analysis-panel {
          max-width: 1400px;
          margin: 3rem auto;
          padding: 0 2rem 4rem;
        }

        .panel-header {
          border-left: 4px solid;
          padding-left: 1.5rem;
          margin-bottom: 2rem;
        }

        .panel-header h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .panel-header p {
          color: rgba(255, 255, 255, 0.6);
        }

        .input-section {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        input {
          flex: 1;
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1rem 1.5rem;
          color: #fff;
          font-size: 1rem;
          transition: all 0.3s;
        }

        input:focus {
          outline: none;
          border-color: rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.08);
        }

        input::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        button {
          padding: 1rem 2rem;
          border: none;
          border-radius: 12px;
          color: #000;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
          white-space: nowrap;
        }

        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .error-message {
          background: rgba(255, 77, 77, 0.1);
          border: 1px solid rgba(255, 77, 77, 0.3);
          border-radius: 12px;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #ff4d4d;
          margin-bottom: 2rem;
        }

        .results-section {
          background: rgba(15, 20, 35, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 2.5rem;
          animation: slideIn 0.4s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .results-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }

        .header-left {
          flex: 1;
        }

        .report-badge {
          display: inline-block;
          background: rgba(0, 255, 136, 0.1);
          border: 1px solid rgba(0, 255, 136, 0.3);
          color: #00ff88;
          padding: 0.4rem 1rem;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin-bottom: 1rem;
        }

        .results-header h3 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .timestamp {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.875rem;
          font-family: 'Courier New', monospace;
        }

        .service-tag {
          padding: 0.75rem 1.25rem;
          border-radius: 10px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          white-space: nowrap;
        }

        .analysis-grid {
          display: grid;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .analysis-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-top: 3px solid;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s;
        }

        .analysis-card:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateX(4px);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem 1.5rem 1rem;
        }

        .section-number {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.875rem;
          flex-shrink: 0;
        }

        .card-header h4 {
          font-size: 1.125rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
        }

        .card-content {
          padding: 0 1.5rem 1.5rem;
        }

        .metrics-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .metric-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .metric-label {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 500;
        }

        .metric-value {
          font-size: 1.25rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-family: 'Courier New', monospace;
        }

        .metric-value.positive {
          color: #00ff88;
        }

        .metric-value.negative {
          color: #ff4d4d;
        }

        .metric-value.neutral {
          color: rgba(255, 255, 255, 0.9);
        }

        .section-text {
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.85);
        }

        .section-text p {
          margin-bottom: 1rem;
        }

        .section-text p:last-child {
          margin-bottom: 0;
        }

        .highlights {
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .highlight-item {
          background: rgba(255, 255, 255, 0.02);
          border-left: 3px solid;
          border-radius: 6px;
          padding: 0.875rem 1rem;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          line-height: 1.6;
        }

        .highlight-item svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .report-footer {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .disclaimer {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: rgba(255, 170, 0, 0.05);
          border: 1px solid rgba(255, 170, 0, 0.2);
          border-radius: 10px;
          font-size: 0.875rem;
          color: rgba(255, 170, 0, 0.9);
          line-height: 1.6;
        }

        .disclaimer svg {
          flex-shrink: 0;
          color: #ffaa00;
        }

        .header-controls {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .control-buttons {
          display: flex;
          gap: 0.75rem;
        }

        .header-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .header-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.9);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .header-btn.active {
          background: rgba(0, 255, 136, 0.2);
          border-color: rgba(0, 255, 136, 0.4);
          color: #00ff88;
        }

        .view-toggle {
          padding: 0.65rem 0.75rem;
        }

        .quick-access-panel {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.5rem 2rem;
          background: rgba(0, 255, 136, 0.03);
          border-bottom: 1px solid rgba(0, 255, 136, 0.1);
        }

        .quick-access-content {
          display: flex;
          gap: 3rem;
        }

        .quick-section {
          flex: 1;
        }

        .quick-section h4 {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .quick-items {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .quick-item {
          background: rgba(77, 158, 255, 0.1);
          border: 1px solid rgba(77, 158, 255, 0.2);
          border-radius: 6px;
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.25rem;
        }

        .quick-item:hover {
          background: rgba(77, 158, 255, 0.2);
          border-color: rgba(77, 158, 255, 0.4);
          transform: translateY(-2px);
        }

        .quick-label {
          color: rgba(77, 158, 255, 0.9);
          font-weight: 600;
        }

        .quick-ticker {
          color: rgba(255, 255, 255, 0.5);
        }

        .ticker-item {
          background: rgba(0, 255, 136, 0.1);
          border-color: rgba(0, 255, 136, 0.2);
        }

        .ticker-item:hover {
          background: rgba(0, 255, 136, 0.2);
          border-color: rgba(0, 255, 136, 0.4);
        }

        .side-panel {
          position: fixed;
          top: 120px;
          right: 0;
          width: 350px;
          height: calc(100vh - 120px);
          background: rgba(15, 20, 35, 0.95);
          backdrop-filter: blur(20px);
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 50;
          display: flex;
          flex-direction: column;
          animation: slideInRight 0.3s ease-out;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .panel-header-side {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .panel-header-side h3 {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 0;
        }

        .panel-header-side button {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          font-size: 1.5rem;
          padding: 0;
          transition: all 0.3s;
        }

        .panel-header-side button:hover {
          color: rgba(255, 255, 255, 0.9);
        }

        .panel-content {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }

        .empty-state {
          color: rgba(255, 255, 255, 0.4);
          text-align: center;
          padding: 2rem 1rem;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .watchlist-items,
        .portfolio-items {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .watchlist-item,
        .portfolio-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s;
        }

        .watchlist-item:hover,
        .portfolio-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.15);
        }

        .portfolio-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .portfolio-name {
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
        }

        .portfolio-date {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.4);
        }

        .portfolio-perf {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .performance {
          font-weight: 600;
          font-size: 0.85rem;
        }

        .performance.positive {
          color: #00ff88;
        }

        .performance.negative {
          color: #ff4d4d;
        }

        .watchlist-item button,
        .portfolio-item button {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.4);
          cursor: pointer;
          padding: 0.4rem;
          transition: all 0.3s;
        }

        .watchlist-item button:hover,
        .portfolio-item button:hover {
          color: #ff4d4d;
          transform: scale(1.1);
        }

        .button-group {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .primary-btn {
          padding: 1rem 2rem;
          border: none;
          border-radius: 12px;
          color: #000;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .primary-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .primary-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .quick-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(255, 255, 255, 0.6);
          border-radius: 10px;
          padding: 0.75rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.15);
          color: rgba(255, 255, 255, 0.9);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .export-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: rgba(0, 255, 136, 0.1);
          border: 1px solid rgba(0, 255, 136, 0.3);
          color: #00ff88;
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .export-btn:hover {
          background: rgba(0, 255, 136, 0.2);
          border-color: rgba(0, 255, 136, 0.5);
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .side-panel {
            width: 300px;
          }

          .quick-access-content {
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .side-panel {
            width: 100%;
            max-width: 100vw;
          }

          .header-controls {
            flex-direction: column;
            gap: 1rem;
            width: 100%;
          }

          .control-buttons {
            width: 100%;
            flex-wrap: wrap;
          }

          .header-btn {
            flex: 1;
            min-width: 120px;
          }

          .header-content {
            flex-direction: column;
            gap: 1.5rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
            padding: 0 1rem;
          }

          .analysis-panel {
            padding: 0 1rem 2rem;
          }

          .input-section {
            flex-direction: column;
          }

          .button-group {
            width: 100%;
          }

          .primary-btn {
            width: 100%;
          }

          h1 {
            font-size: 1.5rem;
          }

          .quick-access-content {
            flex-direction: column;
            gap: 1rem;
          }

          .quick-access-panel {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default FinancialMarketplace;
