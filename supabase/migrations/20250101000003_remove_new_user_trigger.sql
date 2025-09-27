-- This script removes the previous trigger and function
-- to replace it with a more robust client-side handling.

-- Drop the trigger from the auth.users table
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Drop the function
DROP FUNCTION IF EXISTS public.handle_new_user();
