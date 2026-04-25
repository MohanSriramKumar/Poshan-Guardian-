-- Enable pgcrypto for password hashing if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
DECLARE
  -- Create UUIDs for Users
  parent1_id UUID := gen_random_uuid();
  parent2_id UUID := gen_random_uuid();
  aww1_id UUID := gen_random_uuid();
  supervisor1_id UUID := gen_random_uuid();
  cdpo1_id UUID := gen_random_uuid();

  -- Create UUIDs for Data
  centre1_id UUID := gen_random_uuid();
  child1_id UUID := gen_random_uuid();
  child2_id UUID := gen_random_uuid();
BEGIN
  ---------------------------------------------------------
  -- 1. INSERT USERS INTO auth.users
  ---------------------------------------------------------
  -- Parent 1
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, aud, confirmation_token)
  VALUES (parent1_id, '00000000-0000-0000-0000-000000000000', 'parent1@example.com', crypt('Password123!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Ramesh Kumar"}', now(), now(), 'authenticated', 'authenticated', '');

  -- Parent 2
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, aud, confirmation_token)
  VALUES (parent2_id, '00000000-0000-0000-0000-000000000000', 'parent2@example.com', crypt('Password123!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Sita Devi"}', now(), now(), 'authenticated', 'authenticated', '');

  -- AWW 1
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, aud, confirmation_token)
  VALUES (aww1_id, '00000000-0000-0000-0000-000000000000', 'aww1@example.com', crypt('Password123!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Priya Sharma"}', now(), now(), 'authenticated', 'authenticated', '');

  -- Supervisor 1
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, aud, confirmation_token)
  VALUES (supervisor1_id, '00000000-0000-0000-0000-000000000000', 'super1@example.com', crypt('Password123!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Anjali Desai"}', now(), now(), 'authenticated', 'authenticated', '');

  -- CDPO 1
  INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, aud, confirmation_token)
  VALUES (cdpo1_id, '00000000-0000-0000-0000-000000000000', 'cdpo1@example.com', crypt('Password123!', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Mr. Verma"}', now(), now(), 'authenticated', 'authenticated', '');

  ---------------------------------------------------------
  -- 2. INSERT IDENTITIES (Required for auth to work smoothly)
  ---------------------------------------------------------
  INSERT INTO auth.identities (id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  VALUES 
    (parent1_id, parent1_id, format('{"sub":"%s","email":"%s"}', parent1_id::text, 'parent1@example.com')::jsonb, 'email', now(), now(), now()),
    (parent2_id, parent2_id, format('{"sub":"%s","email":"%s"}', parent2_id::text, 'parent2@example.com')::jsonb, 'email', now(), now(), now()),
    (aww1_id, aww1_id, format('{"sub":"%s","email":"%s"}', aww1_id::text, 'aww1@example.com')::jsonb, 'email', now(), now(), now()),
    (supervisor1_id, supervisor1_id, format('{"sub":"%s","email":"%s"}', supervisor1_id::text, 'super1@example.com')::jsonb, 'email', now(), now(), now()),
    (cdpo1_id, cdpo1_id, format('{"sub":"%s","email":"%s"}', cdpo1_id::text, 'cdpo1@example.com')::jsonb, 'email', now(), now(), now());

  ---------------------------------------------------------
  -- 3. INSERT USER ROLES AND PROFILES
  ---------------------------------------------------------
  INSERT INTO public.user_roles (user_id, role) VALUES 
    (parent1_id, 'parent'),
    (parent2_id, 'parent'),
    (aww1_id, 'aww'),
    (supervisor1_id, 'supervisor'),
    (cdpo1_id, 'cdpo');

  INSERT INTO public.profiles (id, full_name, phone) VALUES 
    (parent1_id, 'Ramesh Kumar', '9876543210'),
    (parent2_id, 'Sita Devi', '9876543211'),
    (aww1_id, 'Priya Sharma', '9876543212'),
    (supervisor1_id, 'Anjali Desai', '9876543213'),
    (cdpo1_id, 'Mr. Verma', '9876543214');

  ---------------------------------------------------------
  -- 4. INSERT CENTRES
  ---------------------------------------------------------
  INSERT INTO public.centres (id, name, district, address, aww_id, supervisor_id) 
  VALUES (centre1_id, 'Tambaram Central Anganwadi', 'Chennai', '123 Main St, Tambaram', aww1_id, supervisor1_id);

  -- Link AWW and Parents to the Centre in profiles
  UPDATE public.profiles SET centre_id = centre1_id WHERE id IN (aww1_id, parent1_id, parent2_id);

  ---------------------------------------------------------
  -- 5. INSERT CHILDREN
  ---------------------------------------------------------
  INSERT INTO public.children (id, full_name, date_of_birth, gender, parent_id, centre_id) VALUES
    (child1_id, 'Aarav Kumar', '2023-01-15', 'Male', parent1_id, centre1_id),
    (child2_id, 'Diya Devi', '2022-11-20', 'Female', parent2_id, centre1_id);

  ---------------------------------------------------------
  -- 6. INSERT SYNTHETIC DATA: GROWTH RECORDS
  ---------------------------------------------------------
  INSERT INTO public.growth_records (child_id, height_cm, weight_kg, recorded_by, recorded_at) VALUES
    (child1_id, 82.5, 11.2, aww1_id, now() - interval '2 months'),
    (child1_id, 83.0, 11.5, aww1_id, now() - interval '1 month'),
    (child1_id, 83.5, 11.8, aww1_id, now()),
    (child2_id, 88.0, 12.1, aww1_id, now() - interval '1 month'),
    (child2_id, 88.5, 12.3, aww1_id, now());

  ---------------------------------------------------------
  -- 7. INSERT SYNTHETIC DATA: MONTHLY REPORTS
  ---------------------------------------------------------
  INSERT INTO public.monthly_reports (aww_user_id, centre_id, category, report_month, report_year, description, status, score) VALUES
    (aww1_id, centre1_id, 'growth_monitoring', EXTRACT(MONTH FROM now())::int, EXTRACT(YEAR FROM now())::int, 'Completed weighing for 15 children', 'accepted', 10),
    (aww1_id, centre1_id, 'nutrition_distribution', EXTRACT(MONTH FROM now())::int, EXTRACT(YEAR FROM now())::int, 'Distributed THR to pregnant women', 'pending', 0),
    (aww1_id, centre1_id, 'stock_delivery', EXTRACT(MONTH FROM now())::int, EXTRACT(YEAR FROM now())::int, 'Received monthly dry ration delivery', 'accepted', 5);

END $$;
