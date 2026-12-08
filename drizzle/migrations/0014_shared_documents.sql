CREATE TABLE public.shared_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  url text NOT NULL,
  description text,
  category text NOT NULL DEFAULT 'General',
  created_by text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT shared_documents_google_url CHECK (url ~ '^https://(docs|drive)\.google\.com/')
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.shared_documents TO authenticated;
GRANT ALL ON public.shared_documents TO service_role;
ALTER TABLE public.shared_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage shared documents" ON public.shared_documents FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));