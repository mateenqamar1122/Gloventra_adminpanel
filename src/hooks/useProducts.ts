import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  image_url: string;
  category: string;
  category_id: string | null;
  rating?: number;
  inStock: boolean;
  stock: number;
  is_featured: boolean;
  slug: string;
}

interface UseProductsOptions {
  category?: string;
  featured?: boolean;
  limit?: number;
}

export const useProducts = (options: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Memoize options to prevent infinite loops
  const category = options.category;
  const featured = options.featured;
  const limit = options.limit;

  useEffect(() => {
    let isMounted = true;
    
    const fetchProducts = async () => {
      try {
        let query = supabase
          .from('products')
          .select(`
            id,
            name,
            description,
            price,
            image_url,
            category_id,
            stock_quantity,
            is_featured,
            is_active,
            slug,
            categories (
              name
            )
          `)
          .eq('is_active', true);

        if (featured) {
          query = query.eq('is_featured', true);
        }

        if (limit) {
          query = query.limit(limit);
        }

        const { data, error: fetchError } = await query;

        if (!isMounted) return;

        if (fetchError) {
          throw fetchError;
        }

        const mappedProducts: Product[] = (data || []).map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description || '',
          price: Number(item.price),
          image: item.image_url || '/placeholder.svg',
          image_url: item.image_url || '/placeholder.svg',
          category: item.categories?.name || 'Uncategorized',
          category_id: item.category_id,
          rating: 4.5,
          inStock: item.stock_quantity > 0,
          stock: item.stock_quantity,
          is_featured: item.is_featured || false,
          slug: item.slug,
        }));

        // Filter by category name if provided
        if (category && category !== 'all') {
          setProducts(mappedProducts.filter(p => 
            p.category.toLowerCase() === category.toLowerCase()
          ));
        } else {
          setProducts(mappedProducts);
        }
      } catch (err: any) {
        if (isMounted) {
          console.error('Error fetching products:', err);
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    setLoading(true);
    fetchProducts();
    
    return () => {
      isMounted = false;
    };
  }, [category, featured, limit]);

  return { products, loading, error };
};

export const useProduct = (id: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const { data, error: fetchError } = await supabase
          .from('products')
          .select(`
            id,
            name,
            description,
            price,
            image_url,
            category_id,
            stock_quantity,
            is_featured,
            is_active,
            slug,
            categories (
              name
            )
          `)
          .eq('id', id)
          .single();

        if (fetchError) {
          throw fetchError;
        }

        if (data) {
          setProduct({
            id: data.id,
            name: data.name,
            description: data.description || '',
            price: Number(data.price),
            image: data.image_url || '/placeholder.svg',
            image_url: data.image_url || '/placeholder.svg',
            category: (data as any).categories?.name || 'Uncategorized',
            category_id: data.category_id,
            rating: 4.5 + Math.random() * 0.5,
            inStock: data.stock_quantity > 0,
            stock: data.stock_quantity,
            is_featured: data.is_featured || false,
            slug: data.slug,
          });
        }
      } catch (err: any) {
        console.error('Error fetching product:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
};

export const useCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('name')
          .order('name');

        if (error) throw error;

        setCategories(['all', ...(data?.map(c => c.name) || [])]);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setCategories(['all']);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading };
};
