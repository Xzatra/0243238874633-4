CREATE TABLE public.ocean_brief_subscribers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL,
 email text NOT NULL UNIQUE,
 source text NOT NULL,
 consent_text text NOT NULL,
 consent_at timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.ocean_brief_subscribers TO service_role;
ALTER TABLE public.ocean_brief_subscribers ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.ocean_brief_subscribers IS 'Private Ocean Brief opt-in leads; no newsletter sending is configured.';
CREATE TABLE public.ocean_brief_signup_limits (
 key text PRIMARY KEY,
 window_start timestamptz NOT NULL DEFAULT now(),
 attempts integer NOT NULL DEFAULT 1
);
GRANT ALL ON public.ocean_brief_signup_limits TO service_role;
ALTER TABLE public.ocean_brief_signup_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.capture_ocean_brief_subscriber(p_name text, p_email text, p_source text, p_consent_text text, p_rate_key text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE attempt_count integer;
BEGIN
 INSERT INTO public.ocean_brief_signup_limits AS limits (key) VALUES (p_rate_key)
 ON CONFLICT (key) DO UPDATE SET
 attempts = CASE WHEN limits.window_start < now() - interval '1 hour' THEN 1 ELSE limits.attempts + 1 END,
 window_start = CASE WHEN limits.window_start < now() - interval '1 hour' THEN now() ELSE limits.window_start END
 RETURNING attempts INTO attempt_count;
 IF attempt_count > 10 THEN RAISE EXCEPTION 'Too many sign-up attempts' USING ERRCODE = 'P0001'; END IF;
 INSERT INTO public.ocean_brief_subscribers(name, email, source, consent_text)
 VALUES (p_name, p_email, p_source, p_consent_text)
 ON CONFLICT (email) DO NOTHING;
END;
$$;
REVOKE ALL ON FUNCTION public.capture_ocean_brief_subscriber(text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.capture_ocean_brief_subscriber(text, text, text, text, text) TO service_role;