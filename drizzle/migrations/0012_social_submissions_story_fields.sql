ALTER TABLE public.social_submissions
  ADD COLUMN people jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN event_date text,
  ADD COLUMN location text,
  ADD COLUMN significance text,
  ADD COLUMN significance_note text,
  ADD COLUMN extra_context text,
  ADD COLUMN confirm_before_publish boolean NOT NULL DEFAULT false,
  ADD COLUMN permission_status text,
  ADD COLUMN category_answers jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.social_submissions.people IS 'People identified in the submitted photos: name, title, company, position, affiliation, photo paths.';
COMMENT ON COLUMN public.social_submissions.permission_status IS 'Contributor clearance: cleared | not_sure | not_yet. Anything other than cleared routes to permission review.';
COMMENT ON COLUMN public.social_submissions.timing IS 'DEPRECATED: no longer collected; replaced by event_date.';
COMMENT ON COLUMN public.social_submissions.timing_date IS 'DEPRECATED: no longer collected; replaced by event_date.';
COMMENT ON COLUMN public.social_submissions.timing_reason IS 'DEPRECATED: no longer collected.';
COMMENT ON COLUMN public.social_submissions.permission_confirmed IS 'DEPRECATED: replaced by permission_status.';
COMMENT ON COLUMN public.social_submissions.media_notes IS 'DEPRECATED: replaced by extra_context and per-photo people identification.';