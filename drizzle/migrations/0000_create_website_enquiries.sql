CREATE TABLE public.website_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 1 AND 100),
  phone text NOT NULL CHECK (phone ~ '^[+()0-9 -]{7,20}$' AND char_length(regexp_replace(phone, '[^0-9]', '', 'g')) BETWEEN 7 AND 15),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  service_required text NOT NULL CHECK (service_required IN (
    'Income Tax Filing',
    'GST Registration',
    'GST Monthly Filing',
    'GST Refund',
    'Project Reports',
    'Firm Registration',
    'Projected & Estimated Financial Statements',
    'Bookkeeping'
  )),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 1500),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.website_enquiries TO anon, authenticated;
GRANT ALL ON public.website_enquiries TO service_role;
ALTER TABLE public.website_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit website enquiries"
  ON public.website_enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);