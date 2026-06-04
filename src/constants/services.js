import { 
  TrendingUp, 
  BarChart3, 
  Shield, 
  Activity, 
  GitCompare, 
  Newspaper 
} from 'lucide-react';

export const services = [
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
