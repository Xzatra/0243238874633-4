CREATE TABLE public.admin_access_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  email text NOT NULL,
  full_name text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz,
  decided_by text
);
GRANT SELECT ON public.admin_access_requests TO authenticated;
GRANT ALL ON public.admin_access_requests TO service_role;
ALTER TABLE public.admin_access_requests ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_owner(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM auth.users WHERE id = _user_id
    AND lower(email) IN ('matt@globalocean.com.au','hello@noxxai.com'))
$$;

CREATE POLICY "Owners read access requests" ON public.admin_access_requests FOR SELECT TO authenticated USING (public.is_owner(auth.uid()));
CREATE POLICY "Users read own access request" ON public.admin_access_requests FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.record_admin_access_request()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(NEW.email) NOT IN ('matt@globalocean.com.au','hello@noxxai.com') THEN
    INSERT INTO public.admin_access_requests (user_id, email, full_name)
    VALUES (NEW.id, lower(NEW.email), nullif(trim(NEW.raw_user_meta_data->>'full_name'), ''))
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER on_auth_user_access_request AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.record_admin_access_request();

CREATE OR REPLACE FUNCTION public.decide_admin_access(_request_id uuid, _decision text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.admin_access_requests; who text;
BEGIN
  IF NOT public.is_owner(auth.uid()) THEN RAISE EXCEPTION 'Only owners can approve admin access'; END IF;
  IF _decision NOT IN ('approved','declined','revoked') THEN RAISE EXCEPTION 'Invalid decision'; END IF;
  SELECT * INTO r FROM public.admin_access_requests WHERE id = _request_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Request not found'; END IF;
  SELECT email INTO who FROM auth.users WHERE id = auth.uid();
  IF _decision = 'approved' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (r.user_id, 'admin') ON CONFLICT DO NOTHING;
  ELSE
    DELETE FROM public.user_roles WHERE user_id = r.user_id AND role = 'admin';
  END IF;
  UPDATE public.admin_access_requests SET status = _decision, decided_at = now(), decided_by = who WHERE id = _request_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.decide_admin_access(uuid, text) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.decide_admin_access(uuid, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_owner(uuid) TO authenticated;