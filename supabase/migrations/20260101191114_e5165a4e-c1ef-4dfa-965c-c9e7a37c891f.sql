-- Drop the restrictive policy
DROP POLICY IF EXISTS "Anyone can view active products" ON public.products;

-- Create a permissive policy instead
CREATE POLICY "Anyone can view active products" 
ON public.products 
FOR SELECT 
TO public
USING (is_active = true);

-- Also fix categories policy to be permissive
DROP POLICY IF EXISTS "Anyone can view categories" ON public.categories;

CREATE POLICY "Anyone can view categories" 
ON public.categories 
FOR SELECT 
TO public
USING (true);