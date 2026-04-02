-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create the jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  salary TEXT,
  description TEXT NOT NULL,
  url TEXT UNIQUE NOT NULL,
  skills TEXT[] DEFAULT '{}',
  embedding vector(768), -- Gemini text-embedding-004 outputs 768 dimensions
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Note: RLS (Row Level Security) is disabled by default, which is fine for a side project/local local where we want anonymous reads, but you might want to configure it for production.
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Allow public read access to jobs
CREATE POLICY "Public profiles are viewable by everyone."
  ON jobs FOR SELECT
  USING ( true );

-- For simplicity in the demo, we allow insert/update from the service role (Next.js server) which bypasses RLS anyway.
-- So we just need the select policy above for the public frontend to search.

-- Create a function to similarity search jobs (for resume matching)
CREATE OR REPLACE FUNCTION match_jobs(
  query_embedding vector(768),
  match_threshold float,
  match_count int
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  company TEXT,
  location TEXT,
  salary TEXT,
  description TEXT,
  url TEXT,
  skills TEXT[],
  created_at TIMESTAMP WITH TIME ZONE,
  similarity float
)
LANGUAGE sql
STABLE
AS $$
  SELECT
    jobs.id,
    jobs.title,
    jobs.company,
    jobs.location,
    jobs.salary,
    jobs.description,
    jobs.url,
    jobs.skills,
    jobs.created_at,
    1 - (jobs.embedding <=> query_embedding) as similarity
  FROM jobs
  WHERE 1 - (jobs.embedding <=> query_embedding) > match_threshold
  ORDER BY jobs.embedding <=> query_embedding
  LIMIT match_count;
$$;
