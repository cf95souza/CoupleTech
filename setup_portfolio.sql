-- 1. Create the portfolio_projects table
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    metric1_value TEXT NOT NULL,
    metric1_label TEXT NOT NULL,
    metric2_value TEXT NOT NULL,
    metric2_label TEXT NOT NULL,
    image_url TEXT NOT NULL
);

-- 2. Set up RLS (Row Level Security) for the table
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

-- Limpar policies antigas
DROP POLICY IF EXISTS "Allow public read access to portfolio projects" ON public.portfolio_projects;
DROP POLICY IF EXISTS "Allow anonymous insert" ON public.portfolio_projects;
DROP POLICY IF EXISTS "Allow authenticated insert" ON public.portfolio_projects;
DROP POLICY IF EXISTS "Allow authenticated update" ON public.portfolio_projects;
DROP POLICY IF EXISTS "Allow authenticated delete" ON public.portfolio_projects;

-- Allow anonymous read access
CREATE POLICY "Allow public read access to portfolio projects"
ON public.portfolio_projects
FOR SELECT
TO public
USING (true);

-- Allow authenticated insert
CREATE POLICY "Allow authenticated insert"
ON public.portfolio_projects
FOR INSERT
TO authenticated
WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated update
CREATE POLICY "Allow authenticated update"
ON public.portfolio_projects
FOR UPDATE
TO authenticated
USING (auth.role() = 'authenticated');

-- Allow authenticated delete
CREATE POLICY "Allow authenticated delete"
ON public.portfolio_projects
FOR DELETE
TO authenticated
USING (auth.role() = 'authenticated');

-- 3. Create the storage bucket for images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- 4. Set up Storage Policies for the bucket
-- Limpar policies antigas do storage
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated Upload" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated Update" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated Delete" ON storage.objects;

-- Allow public access to view images
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'portfolio-images');

-- Allow authenticated upload
CREATE POLICY "Authenticated Upload"
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');

-- Allow authenticated update for images
CREATE POLICY "Authenticated Update"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');

-- Allow authenticated delete for images
CREATE POLICY "Authenticated Delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'portfolio-images' AND auth.role() = 'authenticated');
