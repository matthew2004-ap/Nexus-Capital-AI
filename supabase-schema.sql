-- Run this SQL in your Supabase SQL Editor to set up your database schema

-- 1. Enable UUID extension (optional but recommended for IDs)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Watchlist Table
CREATE TABLE IF NOT EXISTS watchlist (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  symbol TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  date TEXT NOT NULL,
  performance TEXT NOT NULL DEFAULT '+0.0%',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Analytics History Table
CREATE TABLE IF NOT EXISTS analytics_history (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  service TEXT NOT NULL,
  input TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  summary TEXT NOT NULL,
  full_result TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Enable realtime (optional, for live updates)
ALTER PUBLICATION supabase_realtime ADD TABLE watchlist, portfolio, analytics_history;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_watchlist_created ON watchlist(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_portfolio_created ON portfolio(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_history_created ON analytics_history(created_at DESC);
