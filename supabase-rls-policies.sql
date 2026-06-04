-- Run this in Supabase SQL Editor to set up RLS policies (security)

-- For development, we'll allow full access (disable for production)
-- WARNING: These policies are for local development only!
-- For production, you should add user authentication and restrict access!

-- Enable RLS (if not already enabled)
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_history ENABLE ROW LEVEL SECURITY;

-- Allow all operations for development
CREATE POLICY "Allow full access to watchlist"
  ON watchlist
  FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow full access to portfolio"
  ON portfolio
  FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow full access to history"
  ON analytics_history
  FOR ALL
  USING (true)
  WITH CHECK (true);
