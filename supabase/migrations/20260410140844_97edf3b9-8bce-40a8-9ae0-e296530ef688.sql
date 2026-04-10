
-- Fix privilege escalation: restrict self-insert to 'parent' role only
DROP POLICY IF EXISTS "Users can insert own role" ON public.user_roles;

CREATE POLICY "Users can insert own role as parent only"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND role = 'parent'::app_role
);

-- Create a SECURITY DEFINER function for server-side role assignment (non-parent roles)
CREATE OR REPLACE FUNCTION public.assign_user_role(_user_id uuid, _role app_role)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Only allow cdpo/supervisor to assign roles
  IF NOT (has_role(auth.uid(), 'cdpo') OR has_role(auth.uid(), 'supervisor')) THEN
    RAISE EXCEPTION 'Only supervisors and CDPOs can assign non-parent roles';
  END IF;
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (_user_id, _role)
  ON CONFLICT (user_id, role) DO NOTHING;
END;
$$;
