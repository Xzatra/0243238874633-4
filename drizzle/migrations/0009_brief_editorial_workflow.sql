ALTER TABLE public.brief_drafts
  ADD COLUMN department text,
  ADD COLUMN job_title text,
  ADD COLUMN writing_mode text,
  ADD COLUMN article_type text,
  ADD COLUMN primary_category text,
  ADD COLUMN secondary_categories text[] NOT NULL DEFAULT '{}',
  ADD COLUMN audience text[] NOT NULL DEFAULT '{}',
  ADD COLUMN purpose text,
  ADD COLUMN learn text,
  ADD COLUMN why_now text,
  ADD COLUMN why_now_detail text,
  ADD COLUMN perspective text,
  ADD COLUMN perspective_detail text,
  ADD COLUMN body text,
  ADD COLUMN key_takeaway text,
  ADD COLUMN sources_list jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN attachments jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN time_sensitive boolean NOT NULL DEFAULT false,
  ADD COLUMN event_date text,
  ADD COLUMN publish_deadline text,
  ADD COLUMN urgency_reason text,
  ADD COLUMN confirmations jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN version integer NOT NULL DEFAULT 1,
  ADD COLUMN reference text,
  ADD COLUMN submitted_at timestamptz,
  ADD COLUMN review_notes text,
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

COMMENT ON COLUMN public.brief_drafts.challenge IS 'DEPRECATED: replaced by body in the rebuilt contributor portal';
COMMENT ON COLUMN public.brief_drafts.solution IS 'DEPRECATED: replaced by body in the rebuilt contributor portal';
COMMENT ON COLUMN public.brief_drafts.takeaway IS 'DEPRECATED: replaced by key_takeaway in the rebuilt contributor portal';
COMMENT ON COLUMN public.brief_drafts.sources IS 'DEPRECATED: replaced by sources_list in the rebuilt contributor portal';

CREATE TABLE public.brief_draft_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id uuid NOT NULL REFERENCES public.brief_drafts(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  actor_email text NOT NULL,
  action text NOT NULL,
  note text,
  version integer NOT NULL DEFAULT 1
);
GRANT SELECT, INSERT ON public.brief_draft_events TO authenticated;
GRANT ALL ON public.brief_draft_events TO service_role;
ALTER TABLE public.brief_draft_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read draft events" ON public.brief_draft_events FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins add draft events" ON public.brief_draft_events FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));