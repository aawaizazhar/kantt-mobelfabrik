'use client';
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  ProductId,
  PRODUCT_CATALOGUE,
  makeVariantKey,
  parseVariantKey,
  resolveProductFinish,
} from './data';

type CartState = Record<string, number>;

export interface ToastItem {
  id: number;
  msg: string;
  hidden?: boolean;
}

export interface OrderReceipt {
  reference: string;
  submittedAt: string;
  total: number;
  itemCount: number;
}

interface StoreContextType {
  cart: CartState;
  addCart: (id: string, finishId?: string) => void;
  removeCart: (variantKey: string) => void;
  incCart: (variantKey: string) => void;
  decCart: (variantKey: string) => void;
  emptyCart: () => void;
  cartQty: number;
  cartTotal: number;
  wishlist: string[];
  wishlistCount: number;
  wishlistTotal: number;
  isSaved: (id: string, finishId?: string) => boolean;
  toggleWishlist: (id: string, finishId?: string) => void;
  removeWishlist: (variantKey: string) => void;
  clearWishlist: () => void;
  moveWishlistToCart: (variantKey: string) => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (v: boolean) => void;
  isMenuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  toasts: ToastItem[];
  addToast: (msg: string) => void;
  lastReceipt: OrderReceipt | null;
  setLastReceipt: (r: OrderReceipt | null) => void;
}

const STORAGE_KEY = 'kant_order_slip_v1';
const CART_EVENT = 'kant-order-slip-change';
const WISHLIST_STORAGE_KEY = 'kant_wishlist_v1';
const WISHLIST_EVENT = 'kant-wishlist-change';

const StoreContext = createContext<StoreContextType | null>(null);

function sanitizeCart(raw: string): CartState {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const valid: CartState = {};
    for (const [rawKey, val] of Object.entries(parsed)) {
      const parsedEntry = parseVariantKey(rawKey);
      if (parsedEntry && typeof val === 'number' && Number.isInteger(val) && val > 0 && val <= 99) {
        valid[parsedEntry.key] = Math.min(99, (valid[parsedEntry.key] || 0) + val);
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function sanitizeWishlist(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const valid: string[] = [];
    for (const entry of parsed) {
      if (typeof entry !== 'string') continue;
      const parsedEntry = parseVariantKey(entry);
      if (parsedEntry && !seen.has(parsedEntry.key)) {
        seen.add(parsedEntry.key);
        valid.push(parsedEntry.key);
      }
    }
    return valid;
  } catch {
    return [];
  }
}

function subscribeCart(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getCartSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || '{}';
  } catch {
    return '{}';
  }
}

function getCartServerSnapshot(): string {
  return '{}';
}

function writeCartStorage(next: CartState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeWishlist(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(WISHLIST_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(WISHLIST_EVENT, callback);
  };
}

function getWishlistSnapshot(): string {
  try {
    return window.localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function getWishlistServerSnapshot(): string {
  return '[]';
}

function writeWishlistStorage(next: string[]) {
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(WISHLIST_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const rawCart = useSyncExternalStore(subscribeCart, getCartSnapshot, getCartServerSnapshot);
  const cart = useMemo(() => sanitizeCart(rawCart), [rawCart]);

  const rawWishlist = useSyncExternalStore(
    subscribeWishlist,
    getWishlistSnapshot,
    getWishlistServerSnapshot
  );
  const wishlist = useMemo(() => sanitizeWishlist(rawWishlist), [rawWishlist]);

  const [isDrawerOpen, setDrawerOpenState] = useState(false);
  const [isWishlistOpen, setWishlistOpenState] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(null);

  const setDrawerOpen = useCallback((open: boolean) => {
    setDrawerOpenState(open);
    if (open) {
      setWishlistOpenState(false);
      setMenuOpen(false);
    }
  }, []);

  const setWishlistOpen = useCallback((open: boolean) => {
    setWishlistOpenState(open);
    if (open) {
      setDrawerOpenState(false);
      setMenuOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (isDrawerOpen || isWishlistOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, isWishlistOpen]);

  useEffect(() => {
    if (!isDrawerOpen && !isWishlistOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpenState(false);
        setWishlistOpenState(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, isWishlistOpen]);

  const addToast = useCallback((msg: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts(prev => prev.map(t => (t.id === id ? { ...t, hidden: true } : t)));
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 400);
    }, 2800);
  }, []);

  const addCart = useCallback(
    (id: string, finishId?: string) => {
      if (!(id in PRODUCT_CATALOGUE)) return;
      const productId = id as ProductId;
      const product = PRODUCT_CATALOGUE[productId];
      const variant = resolveProductFinish(productId, finishId);
      const key = makeVariantKey(productId, variant.id);

      setLastReceipt(null);
      const current = sanitizeCart(getCartSnapshot());
      const next = { ...current, [key]: Math.min(99, (current[key] || 0) + 1) };
      writeCartStorage(next);
      addToast(`Added: item ${product.no}, ${product.name} (${variant.label})`);
    },
    [addToast]
  );

  const removeCart = useCallback((variantKey: string) => {
    const parsed = parseVariantKey(variantKey);
    if (!parsed) return;
    const current = sanitizeCart(getCartSnapshot());
    delete current[parsed.key];
    writeCartStorage(current);
  }, []);

  const incCart = useCallback((variantKey: string) => {
    const parsed = parseVariantKey(variantKey);
    if (!parsed) return;
    const current = sanitizeCart(getCartSnapshot());
    current[parsed.key] = Math.min(99, (current[parsed.key] || 0) + 1);
    writeCartStorage(current);
  }, []);

  const decCart = useCallback((variantKey: string) => {
    const parsed = parseVariantKey(variantKey);
    if (!parsed) return;
    const current = sanitizeCart(getCartSnapshot());
    if ((current[parsed.key] || 0) > 1) current[parsed.key]--;
    else delete current[parsed.key];
    writeCartStorage(current);
  }, []);

  const emptyCart = useCallback(() => {
    writeCartStorage({});
  }, []);

  const isSaved = useCallback(
    (id: string, finishId?: string) => {
      if (!(id in PRODUCT_CATALOGUE)) return false;
      const key = makeVariantKey(id as ProductId, finishId);
      return wishlist.includes(key);
    },
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (id: string, finishId?: string) => {
      if (!(id in PRODUCT_CATALOGUE)) return;
      const productId = id as ProductId;
      const product = PRODUCT_CATALOGUE[productId];
      const variant = resolveProductFinish(productId, finishId);
      const key = makeVariantKey(productId, variant.id);

      const current = sanitizeWishlist(getWishlistSnapshot());
      const exists = current.includes(key);
      const next = exists ? current.filter(item => item !== key) : [...current, key];
      writeWishlistStorage(next);
      addToast(
        exists
          ? `Removed from saved: ${product.name} (${variant.label})`
          : `Saved: item ${product.no}, ${product.name} (${variant.label})`
      );
    },
    [addToast]
  );

  const removeWishlist = useCallback(
    (variantKey: string) => {
      const parsed = parseVariantKey(variantKey);
      if (!parsed) return;
      const product = PRODUCT_CATALOGUE[parsed.id];
      const current = sanitizeWishlist(getWishlistSnapshot());
      const next = current.filter(item => item !== parsed.key);
      writeWishlistStorage(next);
      addToast(`Removed from saved: ${product.name} (${parsed.variant.label})`);
    },
    [addToast]
  );

  const clearWishlist = useCallback(() => {
    const current = sanitizeWishlist(getWishlistSnapshot());
    if (!current.length) return;
    writeWishlistStorage([]);
    addToast('Cleared saved pieces');
  }, [addToast]);

  const moveWishlistToCart = useCallback(
    (variantKey: string) => {
      const parsed = parseVariantKey(variantKey);
      if (!parsed) return;
      const product = PRODUCT_CATALOGUE[parsed.id];

      setLastReceipt(null);
      const currentCart = sanitizeCart(getCartSnapshot());
      const nextCart = {
        ...currentCart,
        [parsed.key]: Math.min(99, (currentCart[parsed.key] || 0) + 1),
      };
      writeCartStorage(nextCart);

      const currentWishlist = sanitizeWishlist(getWishlistSnapshot());
      const nextWishlist = currentWishlist.filter(item => item !== parsed.key);
      writeWishlistStorage(nextWishlist);

      addToast(`Moved ${product.name} (${parsed.variant.label}) to order slip`);
    },
    [addToast]
  );

  const cartQty = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [key, qty]) => {
    const parsed = parseVariantKey(key);
    return sum + (parsed ? parsed.variant.price * qty : 0);
  }, 0);

  const wishlistCount = wishlist.length;
  const wishlistTotal = wishlist.reduce((sum, key) => {
    const parsed = parseVariantKey(key);
    return sum + (parsed ? parsed.variant.price : 0);
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        addCart,
        removeCart,
        incCart,
        decCart,
        emptyCart,
        cartQty,
        cartTotal,
        wishlist,
        wishlistCount,
        wishlistTotal,
        isSaved,
        toggleWishlist,
        removeWishlist,
        clearWishlist,
        moveWishlistToCart,
        isDrawerOpen,
        setDrawerOpen,
        isWishlistOpen,
        setWishlistOpen,
        isMenuOpen,
        setMenuOpen,
        toasts,
        addToast,
        lastReceipt,
        setLastReceipt,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
