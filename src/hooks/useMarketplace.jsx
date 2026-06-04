import { useState, useEffect } from 'react';
import {
  fetchWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  fetchPortfolio,
  addToPortfolio,
  removeFromPortfolio,
  fetchHistory,
  addToHistory
} from '../services/dataService';

export function useMarketplace() {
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
  const [dataLoading, setDataLoading] = useState(true);

  // Load initial data on mount
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [wl, pf, hist] = await Promise.all([
          fetchWatchlist(),
          fetchPortfolio(),
          fetchHistory()
        ]);
        setWatchlist(wl);
        setPortfolio(pf);
        setAnalyticsHistory(hist);
      } catch (err) {
        console.error('Error loading initial data:', err);
      } finally {
        setDataLoading(false);
      }
    };
    loadInitialData();
  }, []);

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
      await addToHistory(historyItem);
      // Refresh history
      const updatedHistory = await fetchHistory();
      setAnalyticsHistory(updatedHistory);
    } catch (err) {
      setError(`Analysis failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlistHandler = async () => {
    if (!inputData.trim()) return;
    const success = await addToWatchlist(inputData);
    if (success) {
      // Refresh watchlist after adding
      const updated = await fetchWatchlist();
      setWatchlist(updated);
    }
  };

  const removeFromWatchlistHandler = async (item) => {
    const success = await removeFromWatchlist(item);
    if (success) {
      const updated = await fetchWatchlist();
      setWatchlist(updated);
    }
  };

  const addToPortfolioHandler = async () => {
    if (!inputData.trim()) return;
    const newItem = {
      name: inputData,
      date: new Date().toLocaleDateString(),
      performance: '+2.5%'
    };
    const success = await addToPortfolio(newItem);
    if (success) {
      const updated = await fetchPortfolio();
      setPortfolio(updated);
    }
  };

  const removeFromPortfolioHandler = async (name) => {
    const success = await removeFromPortfolio(name);
    if (success) {
      const updated = await fetchPortfolio();
      setPortfolio(updated);
    }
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

  return {
    activeService,
    setActiveService,
    inputData,
    setInputData,
    analysis,
    setAnalysis,
    loading,
    error,
    viewMode,
    watchlist,
    portfolio,
    showWatchlist,
    setShowWatchlist,
    showPortfolio,
    setShowPortfolio,
    analyticsHistory,
    dateRange,
    analyzeWithAI,
    addToWatchlist: addToWatchlistHandler,
    removeFromWatchlist: removeFromWatchlistHandler,
    addToPortfolio: addToPortfolioHandler,
    removeFromPortfolio: removeFromPortfolioHandler,
    exportAnalysis,
    parseAnalysisToSections,
    dataLoading
  };
}
