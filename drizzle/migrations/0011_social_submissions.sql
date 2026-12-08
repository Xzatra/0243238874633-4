CREATE TABLE public.social_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  reference text,
  status text NOT NULL DEFAULT 'draft',
  contributor_name text NOT NULL,
  contributor_email text NOT NULL,
  department text,
  content_type text,
  story text,
  importance text,
  platforms text[] NOT NULL DEFAULT '{}',
  media jsonb NOT NULL DEFAULT '[]'::jsonb,
  media_notes text,
  timing text,
  timing_date text,
  timing_reason text,
  permission_confirmed boolean NOT NULL DEFAULT false,
  permission_review boolean NOT NULL DEFAULT false,
  submitted_at timestamptz,
  contributor_feedback text,
  internal_notes text,
  caption_meta text,
  caption_linkedin text,
  final_platforms text[] NOT NULL DEFAULT '{}',
  selected_media text[] NOT NULL DEFAULT '{}',
  scheduled_for text,
  published_at timestamptz
);
GRANT SELECT, UPDATE, DELETE ON public.social_submissions TO authenticated;
GRANT ALL ON public.social_submissions TO service_role;
ALTER TABLE public.social_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read social" ON public.social_submissions FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update social" ON public.social_submissions FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete social" ON public.social_submissions FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));