CREATE TABLE public.brief_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'draft',
  contributor_name text NOT NULL,
  contributor_email text NOT NULL,
  co_contributors text,
  headline text NOT NULL,
  deck text NOT NULL,
  categories text[] NOT NULL DEFAULT '{}',
  keywords text,
  challenge text NOT NULL,
  solution text NOT NULL,
  takeaway text NOT NULL,
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  client_cleared boolean NOT NULL DEFAULT false,
  sources text,
  cta text,
  admin_notes text
);
GRANT SELECT, UPDATE, DELETE ON public.brief_drafts TO authenticated;
GRANT ALL ON public.brief_drafts TO service_role;
ALTER TABLE public.brief_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read drafts" ON public.brief_drafts FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update drafts" ON public.brief_drafts FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete drafts" ON public.brief_drafts FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins read draft photos" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'brief-drafts' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete draft photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'brief-drafts' AND public.has_role(auth.uid(), 'admin'));