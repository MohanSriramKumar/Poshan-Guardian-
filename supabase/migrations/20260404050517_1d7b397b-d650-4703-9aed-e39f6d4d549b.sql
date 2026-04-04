
-- Create role enum
CREATE TYPE public.app_role AS ENUM ('parent', 'aww', 'supervisor', 'cdpo');

-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  centre_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- User roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own role" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own role" ON public.user_roles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Security definer function for role checks
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Centres table
CREATE TABLE public.centres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT,
  district TEXT,
  supervisor_id UUID REFERENCES auth.users(id),
  aww_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.centres ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view centres" ON public.centres FOR SELECT TO authenticated USING (true);
CREATE POLICY "AWW can update own centre" ON public.centres FOR UPDATE USING (auth.uid() = aww_id OR auth.uid() = supervisor_id);

-- Children table
CREATE TABLE public.children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
  parent_id UUID REFERENCES auth.users(id),
  centre_id UUID REFERENCES public.centres(id),
  aadhaar_number TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Parents can view own children" ON public.children FOR SELECT USING (auth.uid() = parent_id);
CREATE POLICY "AWW can view centre children" ON public.children FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.centres WHERE centres.id = children.centre_id AND centres.aww_id = auth.uid())
);
CREATE POLICY "Supervisor can view centre children" ON public.children FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.centres WHERE centres.id = children.centre_id AND centres.supervisor_id = auth.uid())
);
CREATE POLICY "CDPO can view all children" ON public.children FOR SELECT USING (public.has_role(auth.uid(), 'cdpo'));
CREATE POLICY "AWW can insert children" ON public.children FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.centres WHERE centres.id = centre_id AND centres.aww_id = auth.uid())
);
CREATE POLICY "AWW can update centre children" ON public.children FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.centres WHERE centres.id = children.centre_id AND centres.aww_id = auth.uid())
);

-- Growth records
CREATE TABLE public.growth_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  height_cm NUMERIC(5,2),
  weight_kg NUMERIC(5,2),
  bmi NUMERIC(5,2),
  muac_cm NUMERIC(5,2),
  recorded_by UUID REFERENCES auth.users(id),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.growth_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "AWW can insert growth records" ON public.growth_records FOR INSERT WITH CHECK (auth.uid() = recorded_by);
CREATE POLICY "Authenticated can view growth records" ON public.growth_records FOR SELECT TO authenticated USING (true);

-- Attendance
CREATE TABLE public.attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  centre_id UUID NOT NULL REFERENCES public.centres(id),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  present BOOLEAN NOT NULL DEFAULT false,
  marked_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(child_id, date)
);
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;

CREATE POLICY "AWW can mark attendance" ON public.attendance FOR INSERT WITH CHECK (auth.uid() = marked_by);
CREATE POLICY "AWW can update attendance" ON public.attendance FOR UPDATE USING (auth.uid() = marked_by);
CREATE POLICY "Authenticated can view attendance" ON public.attendance FOR SELECT TO authenticated USING (true);

-- Vaccinations
CREATE TABLE public.vaccinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  vaccine_name TEXT NOT NULL,
  dose_number INT NOT NULL DEFAULT 1,
  date_given DATE,
  due_date DATE,
  given_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.vaccinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can view vaccinations" ON public.vaccinations FOR SELECT TO authenticated USING (true);
CREATE POLICY "AWW can insert vaccinations" ON public.vaccinations FOR INSERT WITH CHECK (auth.uid() = given_by);
CREATE POLICY "AWW can update vaccinations" ON public.vaccinations FOR UPDATE USING (auth.uid() = given_by);

-- Meals
CREATE TABLE public.meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  centre_id UUID NOT NULL REFERENCES public.centres(id),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'snack')),
  items TEXT,
  servings INT,
  recorded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can view meals" ON public.meals FOR SELECT TO authenticated USING (true);
CREATE POLICY "AWW can insert meals" ON public.meals FOR INSERT WITH CHECK (auth.uid() = recorded_by);

-- Feedback
CREATE TABLE public.feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user UUID NOT NULL REFERENCES auth.users(id),
  to_user UUID REFERENCES auth.users(id),
  centre_id UUID REFERENCES public.centres(id),
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own feedback" ON public.feedback FOR SELECT USING (auth.uid() = from_user OR auth.uid() = to_user);
CREATE POLICY "Supervisor/CDPO can view all feedback" ON public.feedback FOR SELECT USING (
  public.has_role(auth.uid(), 'supervisor') OR public.has_role(auth.uid(), 'cdpo')
);
CREATE POLICY "Users can create feedback" ON public.feedback FOR INSERT WITH CHECK (auth.uid() = from_user);
CREATE POLICY "Assigned user can update feedback" ON public.feedback FOR UPDATE USING (auth.uid() = to_user);

-- Announcements
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  target_role app_role,
  centre_id UUID REFERENCES public.centres(id),
  created_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view relevant announcements" ON public.announcements FOR SELECT TO authenticated USING (
  target_role IS NULL OR target_role::text = (SELECT role::text FROM public.user_roles WHERE user_id = auth.uid() LIMIT 1)
);
CREATE POLICY "Supervisor/CDPO can create announcements" ON public.announcements FOR INSERT WITH CHECK (
  public.has_role(auth.uid(), 'supervisor') OR public.has_role(auth.uid(), 'cdpo')
);

-- Budget allocations
CREATE TABLE public.budget_allocations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  centre_id UUID REFERENCES public.centres(id),
  financial_year TEXT NOT NULL,
  category TEXT NOT NULL,
  allocated NUMERIC(12,2) NOT NULL DEFAULT 0,
  used NUMERIC(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.budget_allocations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Supervisor/CDPO can view budgets" ON public.budget_allocations FOR SELECT USING (
  public.has_role(auth.uid(), 'supervisor') OR public.has_role(auth.uid(), 'cdpo')
);
CREATE POLICY "CDPO can manage budgets" ON public.budget_allocations FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'cdpo'));
CREATE POLICY "CDPO can update budgets" ON public.budget_allocations FOR UPDATE USING (public.has_role(auth.uid(), 'cdpo'));

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Apply triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_centres_updated_at BEFORE UPDATE ON public.centres FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_children_updated_at BEFORE UPDATE ON public.children FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_feedback_updated_at BEFORE UPDATE ON public.feedback FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_budget_updated_at BEFORE UPDATE ON public.budget_allocations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
