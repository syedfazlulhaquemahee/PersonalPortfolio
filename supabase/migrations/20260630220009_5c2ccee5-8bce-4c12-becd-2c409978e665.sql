CREATE TABLE public.phone_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  reason text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT ALL ON public.phone_requests TO service_role;

ALTER TABLE public.phone_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can manage phone requests" ON public.phone_requests FOR ALL TO service_role USING (true) WITH CHECK (true);