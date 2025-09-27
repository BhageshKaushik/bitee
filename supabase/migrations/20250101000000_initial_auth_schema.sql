/*
          # [Initial Schema & Auth Setup]
          This script sets up the initial database schema for the chkr application, including tables for user profiles and role-specific data. It also establishes the core security model through Row-Level Security (RLS) policies and automated triggers for user creation.

          ## Query Description: [This operation will create the main tables for your application and set up critical security policies. It is designed to be run on a new Supabase project and is not expected to cause data loss if the tables do not already exist. It is safe to run, but as a best practice, ensure you have a backup if you are modifying an existing database.]
          
          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Medium"
          - Requires-Backup: false
          - Reversible: false
          
          ## Structure Details:
          - Tables Created: profiles, providers, students, consumers
          - Triggers Created: on_auth_user_created on auth.users
          - Functions Created: handle_new_user()
          
          ## Security Implications:
          - RLS Status: Enabled on all new tables.
          - Policy Changes: Yes, this script creates the initial RLS policies for all tables.
          - Auth Requirements: Policies are based on the logged-in user's UID.
          
          ## Performance Impact:
          - Indexes: Primary keys and foreign keys are indexed by default.
          - Triggers: Adds a trigger to `auth.users` which runs on new user creation.
          - Estimated Impact: Low impact on a new project.
          */

-- 1. PROFILES TABLE
-- This table stores public-facing user data and is linked to auth.users.
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role TEXT CHECK (role IN ('provider', 'student', 'consumer')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
COMMENT ON TABLE public.profiles IS 'Public user profiles, linked to auth.users.';

-- 2. ROLE-SPECIFIC TABLES
-- These tables store data unique to each user role.

CREATE TABLE IF NOT EXISTS public.providers (
  id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  institution_name TEXT,
  institution_address TEXT,
  contact_phone TEXT,
  food_service_type TEXT,
  capacity INTEGER,
  operating_hours JSONB
);
COMMENT ON TABLE public.providers IS 'Provider-specific information.';

CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  student_id TEXT,
  institution TEXT,
  course TEXT,
  year INTEGER
);
COMMENT ON TABLE public.students IS 'Student-specific information.';

CREATE TABLE IF NOT EXISTS public.consumers (
  id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  organization_name TEXT,
  organization_type TEXT CHECK (organization_type IN ('ngo', 'food_bank', 'composting', 'industrial')),
  processing_capacity INTEGER,
  accepted_waste_types TEXT[],
  location TEXT, -- Using TEXT for simplicity, can be geography type
  certification_details JSONB
);
COMMENT ON TABLE public.consumers IS 'Consumer-specific information.';


-- 3. TRIGGER FUNCTION
-- This function automatically creates a user profile and role-specific entry when a new user signs up.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_role TEXT;
  user_full_name TEXT;
BEGIN
  -- Insert into public.profiles
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'role'
  );

  -- Get the role to decide which role-specific table to insert into
  user_role := new.raw_user_meta_data->>'role';

  -- Insert into role-specific table
  IF user_role = 'provider' THEN
    INSERT INTO public.providers (id, institution_name)
    VALUES (new.id, new.raw_user_meta_data->>'institutionName');
  ELSIF user_role = 'student' THEN
    INSERT INTO public.students (id, student_id)
    VALUES (new.id, new.raw_user_meta_data->>'studentId');
  ELSIF user_role = 'consumer' THEN
    INSERT INTO public.consumers (id, organization_name, organization_type)
    VALUES (new.id, new.raw_user_meta_data->>'organizationName', new.raw_user_meta_data->>'organizationType');
  END IF;
  
  RETURN new;
END;
$$;

-- 4. TRIGGER
-- This trigger calls the function when a new user is created in auth.users.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 5. ROW-LEVEL SECURITY (RLS)
-- Enable RLS for all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consumers ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
DROP POLICY IF EXISTS "Users can view their own profile." ON public.profiles;
CREATE POLICY "Users can view their own profile." ON public.profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile." ON public.profiles;
CREATE POLICY "Users can update their own profile." ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Policies for providers
DROP POLICY IF EXISTS "Providers can view their own data." ON public.providers;
CREATE POLICY "Providers can view their own data." ON public.providers
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Providers can update their own data." ON public.providers;
CREATE POLICY "Providers can update their own data." ON public.providers
  FOR UPDATE USING (auth.uid() = id);

-- Policies for students
DROP POLICY IF EXISTS "Students can view their own data." ON public.students;
CREATE POLICY "Students can view their own data." ON public.students
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Students can update their own data." ON public.students;
CREATE POLICY "Students can update their own data." ON public.students
  FOR UPDATE USING (auth.uid() = id);

-- Policies for consumers
DROP POLICY IF EXISTS "Consumers can view their own data." ON public.consumers;
CREATE POLICY "Consumers can view their own data." ON public.consumers
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Consumers can update their own data." ON public.consumers;
CREATE POLICY "Consumers can update their own data." ON public.consumers
  FOR UPDATE USING (auth.uid() = id);
