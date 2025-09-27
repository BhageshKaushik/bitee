/*
          # [Function] handle_updated_at
          Creates a trigger function to automatically update the `updated_at` timestamp on any table it's applied to.

          ## Query Description: "This is a standard utility function to manage timestamps. It has no impact on existing data and is considered safe. It will be used by triggers on other tables to ensure `updated_at` fields are always current."
          
          ## Metadata:
          - Schema-Category: ["Safe"]
          - Impact-Level: ["Low"]
          - Requires-Backup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Creates a function: `public.handle_updated_at()`
          
          ## Security Implications:
          - RLS Status: [N/A]
          - Policy Changes: [No]
          - Auth Requirements: [None]
          
          ## Performance Impact:
          - Indexes: [None]
          - Triggers: [None]
          - Estimated Impact: [Negligible]
          */
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

/*
          # [Table] menus
          Stores menu information created by providers.

          ## Query Description: "This operation creates a new table for storing menus. It is a non-destructive, structural change and will not affect any existing data. It is a prerequisite for menu management features."
          
          ## Metadata:
          - Schema-Category: ["Structural"]
          - Impact-Level: ["Low"]
          - Requires-Backup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Table: `menus`
          - Columns: `id`, `provider_id`, `meal_date`, `meal_period`, `status`, `created_at`, `updated_at`
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated Users]
          
          ## Performance Impact:
          - Indexes: [Primary Key on `id`, Index on `provider_id`]
          - Triggers: [`on_update_menus` for `updated_at`]
          - Estimated Impact: [Low]
          */
CREATE TABLE public.menus (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  meal_date DATE NOT NULL,
  meal_period TEXT NOT NULL CHECK (meal_period IN ('breakfast', 'lunch', 'dinner')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.menus ENABLE ROW LEVEL SECURITY;
CREATE INDEX ON public.menus(provider_id);
CREATE TRIGGER on_update_menus BEFORE UPDATE ON public.menus FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE POLICY "Allow all authenticated users to view menus" ON public.menus FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow providers to manage their own menus" ON public.menus FOR ALL USING (auth.uid() = provider_id) WITH CHECK (auth.uid() = provider_id);

/*
          # [Table] menu_items
          Stores individual items within a menu.

          ## Query Description: "This operation creates a new table for storing menu items. It is a non-destructive, structural change and will not affect any existing data. It is a prerequisite for menu management features."
          
          ## Metadata:
          - Schema-Category: ["Structural"]
          - Impact-Level: ["Low"]
          - Requires-Backup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Table: `menu_items`
          - Columns: `id`, `menu_id`, `food_item_name`, `estimated_quantity`, `unit`, `nutritional_info`, `allergens`, `image_url`, `created_at`, `updated_at`
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated Users]
          
          ## Performance Impact:
          - Indexes: [Primary Key on `id`, Index on `menu_id`]
          - Triggers: [`on_update_menu_items` for `updated_at`]
          - Estimated Impact: [Low]
          */
CREATE TABLE public.menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  menu_id UUID NOT NULL REFERENCES public.menus(id) ON DELETE CASCADE,
  food_item_name TEXT NOT NULL,
  estimated_quantity INTEGER,
  unit TEXT,
  nutritional_info JSONB,
  allergens TEXT[],
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
CREATE INDEX ON public.menu_items(menu_id);
CREATE TRIGGER on_update_menu_items BEFORE UPDATE ON public.menu_items FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE POLICY "Allow all authenticated users to view menu items" ON public.menu_items FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow providers to manage their own menu items" ON public.menu_items FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.menus WHERE menus.id = menu_id AND menus.provider_id = auth.uid()
  )
) WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.menus WHERE menus.id = menu_id AND menus.provider_id = auth.uid()
  )
);

/*
          # [Table] waste_reports
          Stores reports of food waste from providers.

          ## Query Description: "This operation creates a new table for storing waste reports. It is a non-destructive, structural change and will not affect any existing data. This is essential for the core waste tracking functionality."
          
          ## Metadata:
          - Schema-Category: ["Structural"]
          - Impact-Level: ["Low"]
          - Requires-Backup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Table: `waste_reports`
          - Columns: `id`, `provider_id`, `waste_type`, `food_item_name`, `quantity`, `unit`, `description`, `expiry_estimate`, `location_details`, `images`, `status`, `created_at`, `updated_at`
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated Users]
          
          ## Performance Impact:
          - Indexes: [Primary Key on `id`, Index on `provider_id`]
          - Triggers: [`on_update_waste_reports` for `updated_at`]
          - Estimated Impact: [Low]
          */
CREATE TABLE public.waste_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  waste_type TEXT NOT NULL CHECK (waste_type IN ('edible', 'non_edible')),
  food_item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit TEXT NOT NULL,
  description TEXT,
  expiry_estimate TIMESTAMPTZ,
  location_details TEXT,
  images TEXT[],
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'requested', 'allocated', 'collected')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.waste_reports ENABLE ROW LEVEL SECURITY;
CREATE INDEX ON public.waste_reports(provider_id);
CREATE TRIGGER on_update_waste_reports BEFORE UPDATE ON public.waste_reports FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE POLICY "Allow providers to manage their own waste reports" ON public.waste_reports FOR ALL USING (auth.uid() = provider_id) WITH CHECK (auth.uid() = provider_id);
CREATE POLICY "Allow consumers to view available waste reports" ON public.waste_reports FOR SELECT TO authenticated USING (
    (get_my_claim('user_role'))::text = 'consumer' AND status = 'available'
);

/*
          # [Table] feedback
          Stores feedback submitted by students.

          ## Query Description: "This operation creates a new table for storing student feedback. It is a non-destructive, structural change and will not affect any existing data. This is essential for the feedback system."
          
          ## Metadata:
          - Schema-Category: ["Structural"]
          - Impact-Level: ["Low"]
          - Requires-Bckup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Table: `feedback`
          - Columns: `id`, `student_id`, `provider_id`, `menu_item_id`, `overall_rating`, `taste_rating`, `quantity_rating`, `quality_rating`, `comments`, `images`, `is_anonymous`, `created_at`, `updated_at`
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated Users]
          
          ## Performance Impact:
          - Indexes: [Primary Key on `id`, Indexes on `student_id`, `provider_id`, `menu_item_id`]
          - Triggers: [`on_update_feedback` for `updated_at`]
          - Estimated Impact: [Low]
          */
CREATE TABLE public.feedback (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  menu_item_id UUID REFERENCES public.menu_items(id) ON DELETE SET NULL,
  overall_rating INTEGER NOT NULL CHECK (overall_rating >= 1 AND overall_rating <= 5),
  taste_rating INTEGER CHECK (taste_rating >= 1 AND taste_rating <= 5),
  quantity_rating INTEGER CHECK (quantity_rating >= 1 AND quantity_rating <= 5),
  quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
  comments TEXT,
  images TEXT[],
  is_anonymous BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE INDEX ON public.feedback(student_id);
CREATE INDEX ON public.feedback(provider_id);
CREATE INDEX ON public.feedback(menu_item_id);
CREATE TRIGGER on_update_feedback BEFORE UPDATE ON public.feedback FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE POLICY "Allow students to manage their own feedback" ON public.feedback FOR ALL USING (auth.uid() = student_id) WITH CHECK (auth.uid() = student_id);
CREATE POLICY "Allow providers to view feedback for their institution" ON public.feedback FOR SELECT USING (auth.uid() = provider_id);


/*
          # [Table] waste_requests
          Stores requests from consumers for available waste.

          ## Query Description: "This operation creates a new table for managing waste requests. It is a non-destructive, structural change and will not affect any existing data. This is essential for the marketplace functionality."
          
          ## Metadata:
          - Schema-Category: ["Structural"]
          - Impact-Level: ["Low"]
          - Requires-Backup: [false]
          - Reversible: [true]
          
          ## Structure Details:
          - Table: `waste_requests`
          - Columns: `id`, `consumer_id`, `waste_report_id`, `requested_quantity`, `status`, `collection_scheduled_at`, `collection_completed_at`, `notes`, `created_at`, `updated_at`
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated Users]
          
          ## Performance Impact:
          - Indexes: [Primary Key on `id`, Indexes on `consumer_id`, `waste_report_id`]
          - Triggers: [`on_update_waste_requests` for `updated_at`]
          - Estimated Impact: [Low]
          */
CREATE TABLE public.waste_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  consumer_id UUID NOT NULL REFERENCES public.consumers(id) ON DELETE CASCADE,
  waste_report_id UUID NOT NULL REFERENCES public.waste_reports(id) ON DELETE CASCADE,
  requested_quantity INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  collection_scheduled_at TIMESTAMPTZ,
  collection_completed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
ALTER TABLE public.waste_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX ON public.waste_requests(consumer_id);
CREATE INDEX ON public.waste_requests(waste_report_id);
CREATE TRIGGER on_update_waste_requests BEFORE UPDATE ON public.waste_requests FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

CREATE POLICY "Allow consumers to manage their own requests" ON public.waste_requests FOR ALL USING (
    (get_my_claim('user_role'))::text = 'consumer' AND auth.uid() = consumer_id
) WITH CHECK (auth.uid() = consumer_id);

CREATE POLICY "Allow providers to view and update requests for their waste" ON public.waste_requests FOR ALL USING (
    (get_my_claim('user_role'))::text = 'provider' AND EXISTS (
        SELECT 1 FROM public.waste_reports WHERE waste_reports.id = waste_report_id AND waste_reports.provider_id = auth.uid()
    )
);
