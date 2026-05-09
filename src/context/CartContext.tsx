import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  loading: boolean;
  addToCart: (product: { id: string | number; name: string; price: number; image_url?: string; image?: string; category_id?: string; category?: string }) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getCartTotal: () => number;
  getCartCount: () => number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Local storage key
const LOCAL_CART_KEY = 'guest_cart';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  // Get local cart for guests
  const getLocalCart = (): CartItem[] => {
    try {
      const saved = localStorage.getItem(LOCAL_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  // Save local cart for guests
  const saveLocalCart = (items: CartItem[]) => {
    localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(items));
  };

  // Fetch cart from Supabase
  const fetchSupabaseCart = useCallback(async (uid: string): Promise<CartItem[]> => {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        id,
        product_id,
        quantity,
        products (
          id,
          name,
          price,
          image_url,
          category_id
        )
      `)
      .eq('user_id', uid);

    if (error) {
      console.error('Error fetching cart:', error);
      return [];
    }

    return (data || []).map((item: any) => ({
      id: item.id,
      product_id: item.product_id,
      name: item.products?.name || 'Unknown Product',
      price: Number(item.products?.price) || 0,
      image: item.products?.image_url || '/placeholder.svg',
      category: item.products?.category_id || '',
      quantity: item.quantity,
    }));
  }, []);

  // Sync local cart to Supabase when user logs in
  const syncLocalCartToSupabase = async (uid: string) => {
    const localCart = getLocalCart();
    if (localCart.length === 0) return;

    for (const item of localCart) {
      // Check if product already in cart
      const { data: existing } = await supabase
        .from('cart_items')
        .select('id, quantity')
        .eq('user_id', uid)
        .eq('product_id', item.product_id)
        .maybeSingle();

      if (existing) {
        // Update quantity
        await supabase
          .from('cart_items')
          .update({ quantity: existing.quantity + item.quantity })
          .eq('id', existing.id);
      } else {
        // Insert new item
        await supabase.from('cart_items').insert({
          user_id: uid,
          product_id: item.product_id,
          quantity: item.quantity,
        });
      }
    }

    // Clear local cart after sync
    localStorage.removeItem(LOCAL_CART_KEY);
  };

  // Refresh cart
  const refreshCart = useCallback(async () => {
    setLoading(true);
    if (userId) {
      const items = await fetchSupabaseCart(userId);
      setCart(items);
    } else {
      setCart(getLocalCart());
    }
    setLoading(false);
  }, [userId, fetchSupabaseCart]);

  // Listen for auth changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const uid = session?.user?.id ?? null;
        setUserId(uid);

        if (uid && event === 'SIGNED_IN') {
          // Sync local cart then fetch from Supabase
          await syncLocalCartToSupabase(uid);
          const items = await fetchSupabaseCart(uid);
          setCart(items);
        } else if (!uid) {
          setCart(getLocalCart());
        }
        setLoading(false);
      }
    );

    // Initial check
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const uid = session?.user?.id ?? null;
      setUserId(uid);
      if (uid) {
        const items = await fetchSupabaseCart(uid);
        setCart(items);
      } else {
        setCart(getLocalCart());
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchSupabaseCart]);

  // Add to cart - accepts both string and number ids for compatibility
  const addToCart = async (product: { id: string | number; name: string; price: number; image_url?: string; image?: string; category_id?: string; category?: string }) => {
    const productId = String(product.id);
    const productImage = product.image_url || product.image || '/placeholder.svg';
    const productCategory = product.category_id || product.category || '';
    
    if (userId) {
      // Check if already in cart
      const { data: existing } = await supabase
        .from('cart_items')
        .select('id, quantity')
        .eq('user_id', userId)
        .eq('product_id', productId)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity: existing.quantity + 1 })
          .eq('id', existing.id);
        
        if (error) {
          toast.error('Failed to update cart');
          return;
        }
      } else {
        const { error } = await supabase.from('cart_items').insert([{
          user_id: userId,
          product_id: productId,
          quantity: 1,
        }]);

        if (error) {
          toast.error('Failed to add to cart');
          return;
        }
      }

      await refreshCart();
      toast.success('Added to cart!');
    } else {
      // Guest - use local storage
      const localCart = getLocalCart();
      const existingIndex = localCart.findIndex((item) => item.product_id === productId);
      
      if (existingIndex >= 0) {
        localCart[existingIndex].quantity += 1;
      } else {
        localCart.push({
          id: `local_${Date.now()}`,
          product_id: productId,
          name: product.name,
          price: product.price,
          image: productImage,
          category: productCategory,
          quantity: 1,
        });
      }
      
      saveLocalCart(localCart);
      setCart(localCart);
      toast.success('Added to cart!');
    }
  };

  // Remove from cart
  const removeFromCart = async (cartItemId: string) => {
    if (userId) {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', cartItemId)
        .eq('user_id', userId);

      if (error) {
        toast.error('Failed to remove item');
        return;
      }

      await refreshCart();
    } else {
      const localCart = getLocalCart().filter((item) => item.id !== cartItemId);
      saveLocalCart(localCart);
      setCart(localCart);
    }
  };

  // Update quantity
  const updateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(cartItemId);
      return;
    }

    if (userId) {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', cartItemId)
        .eq('user_id', userId);

      if (error) {
        toast.error('Failed to update quantity');
        return;
      }

      await refreshCart();
    } else {
      const localCart = getLocalCart().map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      );
      saveLocalCart(localCart);
      setCart(localCart);
    }
  };

  // Clear cart
  const clearCart = async () => {
    if (userId) {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', userId);

      if (error) {
        toast.error('Failed to clear cart');
        return;
      }

      setCart([]);
    } else {
      localStorage.removeItem(LOCAL_CART_KEY);
      setCart([]);
    }
  };

  // Get cart total
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Get cart count
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
