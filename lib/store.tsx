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
import { ProductId, PRODUCT_CATALOGUE } from './data';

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
  addCart: (id: string) => void;
  removeCart: (id: string) => void;
  incCart: (id: string) => void;
  decCart: (id: string) => void;
  emptyCart: () => void;
  cartQty: number;
  cartTotal: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  isMenuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  toasts: ToastItem[];
  addToast: (msg: string) => void;
  lastReceipt: OrderReceipt | null;
  setLastReceipt: (r: OrderReceipt | null) => void;
}

const STORAGE_KEY = 'kant_order_slip_v1';
const CART_EVENT = 'kant-order-slip-change';
const StoreContext = createContext<StoreContextType | null>(null);

function sanitizeCart(raw: string): CartState {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const valid: CartState = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (key in PRODUCT_CATALOGUE && typeof val === 'number' && Number.isInteger(val) && val > 0 && val <= 99) {
        valid[key] = val;
      }
    }
    return valid;
  } catch {
    return {};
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

export function StoreProvider({ children }: { children: ReactNode }) {
  const rawCart = useSyncExternalStore(subscribeCart, getCartSnapshot, getCartServerSnapshot);
  const cart = useMemo(() => sanitizeCart(rawCart), [rawCart]);

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isDrawerOpen]);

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
    (id: string) => {
      const product = PRODUCT_CATALOGUE[id as ProductId];
      if (!product) return;
      setLastReceipt(null);
      const current = sanitizeCart(getCartSnapshot());
      const next = { ...current, [id]: Math.min(99, (current[id] || 0) + 1) };
      writeCartStorage(next);
      addToast(`Added: item ${product.no}, ${product.name}`);
    },
    [addToast]
  );

  const removeCart = useCallback((id: string) => {
    const current = sanitizeCart(getCartSnapshot());
    delete current[id];
    writeCartStorage(current);
  }, []);

  const incCart = useCallback((id: string) => {
    const current = sanitizeCart(getCartSnapshot());
    if (!(id in PRODUCT_CATALOGUE)) return;
    current[id] = Math.min(99, (current[id] || 0) + 1);
    writeCartStorage(current);
  }, []);

  const decCart = useCallback((id: string) => {
    const current = sanitizeCart(getCartSnapshot());
    if ((current[id] || 0) > 1) current[id]--;
    else delete current[id];
    writeCartStorage(current);
  }, []);

  const emptyCart = useCallback(() => {
    writeCartStorage({});
  }, []);

  const cartQty = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    return sum + (PRODUCT_CATALOGUE[id as ProductId]?.price || 0) * qty;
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
        isDrawerOpen,
        setDrawerOpen,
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
