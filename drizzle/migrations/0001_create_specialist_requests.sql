CREATE TABLE public.specialist_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 1000),
 preferred_time text NOT NULL CHECK (preferred_time IN ('Morning', 'Afternoon')),
 location text NOT NULL CHECK (char_length(location) BETWEEN 1 AND 200)
);
GRANT ALL ON public.specialist_requests TO service_role;
ALTER TABLE public.specialist_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX specialist_requests_email_created_idx ON public.specialist_requests (email, created_at DESC);
CREATE FUNCTION public.limit_specialist_requests() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended(lower(NEW.email), 0));
 IF (SELECT count(*) FROM public.specialist_requests WHERE lower(email) = lower(NEW.email) AND created_at > now() - interval '1 hour') >= 3 THEN
  RAISE EXCEPTION 'Too many requests. Please try again later.';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER specialist_requests_rate_limit BEFORE INSERT ON public.specialist_requests FOR EACH ROW EXECUTE FUNCTION public.limit_specialist_requests();