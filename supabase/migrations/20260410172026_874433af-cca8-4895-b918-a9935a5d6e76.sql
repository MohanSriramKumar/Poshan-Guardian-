
-- Create monthly_reports table
CREATE TABLE public.monthly_reports (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  aww_user_id uuid NOT NULL,
  centre_id uuid REFERENCES public.centres(id),
  category text NOT NULL,
  description text,
  photo_urls text[] DEFAULT '{}',
  report_month integer NOT NULL,
  report_year integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  reviewer_id uuid,
  reviewer_notes text,
  score integer DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.monthly_reports ENABLE ROW LEVEL SECURITY;

-- AWW can insert their own reports
CREATE POLICY "AWW can insert own reports"
ON public.monthly_reports FOR INSERT
WITH CHECK (auth.uid() = aww_user_id);

-- AWW can view own reports
CREATE POLICY "AWW can view own reports"
ON public.monthly_reports FOR SELECT
USING (auth.uid() = aww_user_id);

-- Supervisor/CDPO can view all reports
CREATE POLICY "Supervisor can view all reports"
ON public.monthly_reports FOR SELECT
USING (has_role(auth.uid(), 'supervisor') OR has_role(auth.uid(), 'cdpo'));

-- Supervisor can update reports (accept/reject)
CREATE POLICY "Supervisor can review reports"
ON public.monthly_reports FOR UPDATE
USING (has_role(auth.uid(), 'supervisor') OR has_role(auth.uid(), 'cdpo'));

-- Trigger for updated_at
CREATE TRIGGER update_monthly_reports_updated_at
BEFORE UPDATE ON public.monthly_reports
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.monthly_reports;

-- Storage bucket for report photos
INSERT INTO storage.buckets (id, name, public) VALUES ('report-photos', 'report-photos', true);

-- Storage policies
CREATE POLICY "Authenticated users can upload report photos"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'report-photos');

CREATE POLICY "Anyone can view report photos"
ON storage.objects FOR SELECT
USING (bucket_id = 'report-photos');
