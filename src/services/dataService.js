// Flexible data service - uses Supabase if available, otherwise falls back to localStorage
import { supabase } from '../constants/supabaseClient';

const STORAGE_KEYS = {
  WATCHLIST: 'nexus-watchlist',
  PORTFOLIO: 'nexus-portfolio',
  HISTORY: 'nexus-history'
};

// Check if Supabase is configured
const isSupabaseConfigured = () => {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return url && url !== 'YOUR_SUPABASE_URL' && key && key !== 'YOUR_SUPABASE_ANON_KEY';
};

// WATCHLIST FUNCTIONS
export const fetchWatchlist = async () => {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Error fetching watchlist:', error);
      return [];
    }
    return data.map(item => item.symbol);
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }
};

export const addToWatchlist = async (symbol) => {
  const upperSymbol = symbol.toUpperCase();
  if (isSupabaseConfigured()) {
    const { error } = await supabase
      .from('watchlist')
      .insert([{ symbol: upperSymbol }]);
    if (error) {
      console.error('Error adding to watchlist:', error);
      return false;
    }
    return true;
  } else {
    try {
      const current = await fetchWatchlist();
      if (!current.includes(upperSymbol)) {
        const updated = [...current, upperSymbol];
        localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
      }
      return true;
    } catch {
      return false;
    }
  }
};

export const removeFromWatchlist = async (symbol) => {
  if (isSupabaseConfigured()) {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('symbol', symbol);
    if (error) {
      console.error('Error removing from watchlist:', error);
      return false;
    }
    return true;
  } else {
    try {
      const current = await fetchWatchlist();
      const updated = current.filter(item => item !== symbol);
      localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  }
};

// PORTFOLIO FUNCTIONS
export const fetchPortfolio = async () => {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Error fetching portfolio:', error);
      return [];
    }
    return data;
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }
};

export const addToPortfolio = async (item) => {
  if (isSupabaseConfigured()) {
    const { error } = await supabase
      .from('portfolio')
      .insert([item]);
    if (error) {
      console.error('Error adding to portfolio:', error);
      return false;
    }
    return true;
  } else {
    try {
      const current = await fetchPortfolio();
      if (!current.some(p => p.name === item.name)) {
        const updated = [...current, item];
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(updated));
      }
      return true;
    } catch {
      return false;
    }
  }
};

export const removeFromPortfolio = async (name) => {
  if (isSupabaseConfigured()) {
    const { error } = await supabase
      .from('portfolio')
      .delete()
      .eq('name', name);
    if (error) {
      console.error('Error removing from portfolio:', error);
      return false;
    }
    return true;
  } else {
    try {
      const current = await fetchPortfolio();
      const updated = current.filter(item => item.name !== name);
      localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  }
};

// ANALYTICS HISTORY FUNCTIONS
export const fetchHistory = async () => {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('analytics_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);
    if (error) {
      console.error('Error fetching history:', error);
      return [];
    }
    return data.map(item => ({
      id: item.id,
      service: item.service,
      input: item.input,
      timestamp: item.timestamp,
      summary: item.summary,
      fullResult: item.full_result
    }));
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }
};

export const addToHistory = async (item) => {
  const historyItem = {
    service: item.service,
    input: item.input,
    timestamp: item.timestamp,
    summary: item.summary,
    full_result: item.fullResult
  };
  if (isSupabaseConfigured()) {
    const { error } = await supabase
      .from('analytics_history')
      .insert([historyItem]);
    if (error) {
      console.error('Error adding to history:', error);
      return false;
    }
    return true;
  } else {
    try {
      const current = await fetchHistory();
      const updated = [item, ...current.slice(0, 9)];
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  }
};
