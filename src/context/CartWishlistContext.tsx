import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, CartItemProduct, Coupon } from '../types';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

interface CartWishlistContextType {
  cartItems: CartItemProduct[];
  cartCount: number;
  subtotal: number;
  originalTotal: number;
  totalDiscount: number;
  deliveryCharge: number;
  appliedCoupon: Coupon | null;
  couponDiscount: number;
  finalTotal: number;
  loadingCart: boolean;
  wishlist: Product[];
  loadingWishlist: boolean;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  moveToWishlist: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCouponCode: (code: string) => Promise<void>;
  removeCoupon: () => void;
  toggleWishlist: (product: Product) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (product: Product) => Promise<void>;
  refreshCartAndWishlist: () => Promise<void>;
}

const CartWishlistContext = createContext<CartWishlistContextType | undefined>(undefined);

export const CartWishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { success, error, info } = useToast();

  const [cartItems, setCartItems] = useState<CartItemProduct[]>([]);
  const [loadingCart, setLoadingCart] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loadingWishlist, setLoadingWishlist] = useState<boolean>(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  // Local storage backup for guest browsing
  const [guestCart, setGuestCart] = useState<{ product: Product; quantity: number }[]>(() => {
    try {
      const saved = localStorage.getItem('yasirkart_guest_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [guestWishlist, setGuestWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('yasirkart_guest_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('yasirkart_guest_cart', JSON.stringify(guestCart));
    }
  }, [guestCart, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('yasirkart_guest_wishlist', JSON.stringify(guestWishlist));
    }
  }, [guestWishlist, isAuthenticated]);

  const refreshCartAndWishlist = useCallback(async () => {
    if (isAuthenticated) {
      setLoadingCart(true);
      setLoadingWishlist(true);
      try {
        const [cartData, wishData] = await Promise.all([
          api.getCart().catch(() => ({ items: [] })),
          api.getWishlist().catch(() => ({ wishlist: [] }))
        ]);
        setCartItems(cartData.items || []);
        setWishlist(wishData.wishlist || []);
      } catch (err) {
        console.error('Error fetching cart/wishlist:', err);
      } finally {
        setLoadingCart(false);
        setLoadingWishlist(false);
      }
    } else {
      setCartItems(guestCart);
      setWishlist(guestWishlist);
    }
  }, [isAuthenticated, guestCart, guestWishlist]);

  useEffect(() => {
    refreshCartAndWishlist();
  }, [isAuthenticated, refreshCartAndWishlist]);

  // Calculations
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const originalTotal = cartItems.reduce(
    (sum, item) => sum + (item.product.originalPrice || item.product.price) * item.quantity,
    0
  );
  const totalDiscount = Math.max(0, originalTotal - subtotal);

  // Delivery: Free on orders >= ₹499 or if special promo coupon
  const deliveryCharge = subtotal >= 499 || subtotal === 0 || appliedCoupon?.code === 'FREESHIP' ? 0 : 49;
  const finalTotal = Math.max(0, subtotal - couponDiscount + deliveryCharge);

  const addToCart = async (product: Product, quantity: number = 1) => {
    if (product.stock <= 0) {
      error(`"${product.name}" is currently out of stock.`, 'Out of Stock');
      return;
    }

    if (isAuthenticated) {
      try {
        const data = await api.addToCart(product.id, quantity);
        setCartItems(data.cart.items);
        success(`Added "${product.name}" to your shopping cart!`, 'Cart Updated');
      } catch (err: any) {
        error(err.message || 'Failed to add item to cart.');
      }
    } else {
      setGuestCart(prev => {
        const idx = prev.findIndex(item => item.product.id === product.id);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx].quantity += quantity;
          return updated;
        }
        return [...prev, { product, quantity }];
      });
      success(`Added "${product.name}" to cart!`, 'Added to Cart');
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }

    if (isAuthenticated) {
      try {
        const data = await api.updateCartQty(productId, quantity);
        setCartItems(data.cart.items);
      } catch (err: any) {
        error(err.message || 'Failed to update quantity.');
      }
    } else {
      setGuestCart(prev =>
        prev.map(item => (item.product.id === productId ? { ...item, quantity } : item))
      );
    }
  };

  const removeFromCart = async (productId: string) => {
    if (isAuthenticated) {
      try {
        const data = await api.removeFromCart(productId);
        setCartItems(data.cart.items);
        info('Item removed from cart.', 'Cart Updated');
      } catch (err: any) {
        error(err.message || 'Failed to remove item.');
      }
    } else {
      setGuestCart(prev => prev.filter(item => item.product.id !== productId));
      info('Item removed from cart.', 'Cart Updated');
    }
  };

  const moveToWishlist = async (productId: string) => {
    if (isAuthenticated) {
      try {
        const data = await api.moveToWishlist(productId);
        setCartItems(data.cart.items);
        setWishlist(data.wishlist);
        success('Item moved to your Wishlist!', 'Wishlist');
      } catch (err: any) {
        error(err.message || 'Failed to move to wishlist.');
      }
    } else {
      const itemToMove = guestCart.find(i => i.product.id === productId);
      if (itemToMove) {
        setGuestCart(prev => prev.filter(i => i.product.id !== productId));
        if (!guestWishlist.some(p => p.id === productId)) {
          setGuestWishlist(prev => [...prev, itemToMove.product]);
        }
        success('Item moved to your Wishlist!', 'Wishlist');
      }
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await api.clearCart();
        setCartItems([]);
      } catch (err) {
        console.error('Failed to clear cart:', err);
      }
    } else {
      setGuestCart([]);
    }
    setAppliedCoupon(null);
    setCouponDiscount(0);
  };

  const applyCouponCode = async (code: string) => {
    if (!code || !code.trim()) {
      error('Please enter a valid coupon code.', 'Coupon Required');
      return;
    }
    try {
      const res = await api.applyCoupon(code.trim().toUpperCase(), subtotal);
      setAppliedCoupon(res.coupon);
      setCouponDiscount(res.discount);
      success(res.message, 'Coupon Applied!');
    } catch (err: any) {
      setAppliedCoupon(null);
      setCouponDiscount(0);
      error(err.message || 'Invalid coupon code.', 'Coupon Error');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscount(0);
    info('Coupon code removed.', 'Coupon Removed');
  };

  const toggleWishlist = async (product: Product) => {
    if (isAuthenticated) {
      try {
        const res = await api.toggleWishlist(product.id);
        setWishlist(res.wishlist);
        if (res.inWishlist) {
          success(`Added "${product.name}" to your wishlist!`, 'Wishlist');
        } else {
          info(`Removed "${product.name}" from wishlist.`, 'Wishlist');
        }
      } catch (err: any) {
        error(err.message || 'Failed to update wishlist.');
      }
    } else {
      const exists = guestWishlist.some(p => p.id === product.id);
      if (exists) {
        setGuestWishlist(prev => prev.filter(p => p.id !== product.id));
        info(`Removed "${product.name}" from wishlist.`, 'Wishlist');
      } else {
        setGuestWishlist(prev => [...prev, product]);
        success(`Added "${product.name}" to your wishlist!`, 'Wishlist');
      }
    }
  };

  const isInWishlist = (productId: string) => {
    const list = isAuthenticated ? wishlist : guestWishlist;
    return list.some(p => p.id === productId);
  };

  const moveWishlistToCart = async (product: Product) => {
    if (isAuthenticated) {
      try {
        const data = await api.moveWishlistToCart(product.id);
        setWishlist(data.wishlist);
        setCartItems(data.cart.items);
        success(`Moved "${product.name}" to cart!`, 'Cart');
      } catch (err: any) {
        error(err.message || 'Failed to move to cart.');
      }
    } else {
      setGuestWishlist(prev => prev.filter(p => p.id !== product.id));
      addToCart(product, 1);
    }
  };

  return (
    <CartWishlistContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        originalTotal,
        totalDiscount,
        deliveryCharge,
        appliedCoupon,
        couponDiscount,
        finalTotal,
        loadingCart,
        wishlist,
        loadingWishlist,
        addToCart,
        updateQuantity,
        removeFromCart,
        moveToWishlist,
        clearCart,
        applyCouponCode,
        removeCoupon,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        refreshCartAndWishlist
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
};

export const useCartWishlist = () => {
  const context = useContext(CartWishlistContext);
  if (!context) {
    throw new Error('useCartWishlist must be used within a CartWishlistProvider');
  }
  return context;
};
