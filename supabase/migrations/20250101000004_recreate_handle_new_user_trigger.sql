/*
          # [Recreate New User Trigger]
          This script creates a secure function and trigger to automatically create a user profile upon registration.

          ## Query Description: 
          This operation is safe and essential for the application's authentication flow to work correctly. It creates a new `handle_new_user` function that runs with administrator privileges to insert data into the `profiles` and role-specific tables (e.g., `providers`, `students`). This function is then attached as a trigger to the `auth.users` table, firing after a new user is created. This is the canonical Supabase method for handling user profile creation.
          
          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Low"
          - Requires-Backup: false
          - Reversible: true (the function and trigger can be dropped)
          
          ## Structure Details:
          - Creates function: `public.handle_new_user`
          - Creates trigger: `on_auth_user_created` on `auth.users`
          
          ## Security Implications:
          - RLS Status: The function uses `SECURITY DEFINER` to bypass RLS for profile creation, which is a standard and secure pattern for this use case.
          - Policy Changes: No
          - Auth Requirements: The trigger is fired by the Supabase auth system itself.
          
          ## Performance Impact:
          - Indexes: None
          - Triggers: Adds one trigger to `auth.users`. Impact is negligible as it only fires on user creation.
          - Estimated Impact: Low.
          */

-- 1. Create the function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  -- Create a profile for the new user
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'fullName',
    (new.raw_user_meta_data->>'role')::public.user_role
  );

  -- Create role-specific entry
  CASE (new.raw_user_meta_data->>'role')::text
    WHEN 'provider' THEN
      INSERT INTO public.providers (id, institution_name)
      VALUES (new.id, new.raw_user_meta_data->>'institutionName');
    WHEN 'student' THEN
      INSERT INTO public.students (id, student_id)
      VALUES (new.id, new.raw_user_meta_data->>'studentId');
    WHEN 'consumer' THEN
      INSERT INTO public.consumers (id, organization_name, organization_type)
      VALUES (new.id, new.raw_user_meta_data->>'organizationName', (new.raw_user_meta_data->>'organizationType')::public.consumer_organization_type);
    ELSE
      -- Do nothing or raise an exception if role is invalid
  END CASE;
  
  RETURN new;
END;
$$;

-- 2. Drop the existing trigger if it exists, to ensure a clean slate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 3. Create the trigger to call the function after a new user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
