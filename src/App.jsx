import { services } from './constants/services';
import { useMarketplace } from './hooks/useMarketplace';
import { ServiceCard } from './components/ServiceCard';
import { Header } from './components/Header';
import { QuickAccessPanel } from './components/QuickAccessPanel';
import { WatchlistPanel } from './components/WatchlistPanel';
import { PortfolioPanel } from './components/PortfolioPanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import './styles/index.css';

function App() {
  const {
    activeService,
    setActiveService,
    inputData,
    setInputData,
    analysis,
    setAnalysis,
    loading,
    error,
    watchlist,
    portfolio,
    showWatchlist,
    showPortfolio,
    setShowWatchlist,
    setShowPortfolio,
    analyticsHistory,
    analyzeWithAI,
    addToWatchlist,
    removeFromWatchlist,
    addToPortfolio,
    removeFromPortfolio,
    exportAnalysis,
    parseAnalysisToSections
  } = useMarketplace();

  const handleHistoryItemClick = (item) => {
    setInputData(item.input);
    setAnalysis({
      service: item.service,
      result: item.fullResult,
      timestamp: item.timestamp,
      color: '#4d9eff'
    });
  };

  return (
    <div className="marketplace">
      <Header
        watchlist={watchlist}
        portfolio={portfolio}
        showWatchlist={showWatchlist}
        showPortfolio={showPortfolio}
        setShowWatchlist={setShowWatchlist}
        setShowPortfolio={setShowPortfolio}
      />

      <QuickAccessPanel
        analyticsHistory={analyticsHistory}
        watchlist={watchlist}
        onHistoryItemClick={handleHistoryItemClick}
      />

      {showWatchlist && (
        <WatchlistPanel
          watchlist={watchlist}
          onClose={() => setShowWatchlist(false)}
          onRemove={removeFromWatchlist}
        />
      )}

      {showPortfolio && (
        <PortfolioPanel
          portfolio={portfolio}
          onClose={() => setShowPortfolio(false)}
          onRemove={removeFromPortfolio}
        />
      )}

      <div className="services-grid">
        {services.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            activeService={activeService}
            onSelect={(s) => {
              setActiveService(s);
              setAnalysis(null);
              setInputData('');
              setError(null);
            }}
          />
        ))}
      </div>

      {activeService && (
        <AnalysisPanel
          activeService={activeService}
          inputData={inputData}
          setInputData={setInputData}
          loading={loading}
          error={error}
          analysis={analysis}
          analyzeWithAI={analyzeWithAI}
          addToWatchlist={addToWatchlist}
          addToPortfolio={addToPortfolio}
          exportAnalysis={exportAnalysis}
          parseAnalysisToSections={parseAnalysisToSections}
        />
      )}
    </div>
  );
}

export default App;
