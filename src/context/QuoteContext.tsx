import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';

export interface QuoteItem {
  slug: string;
  name: string;
  quantity: number;
  notes?: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  add: (item: Omit<QuoteItem, 'quantity'> & { quantity?: number }) => void;
  remove: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  updateNotes: (slug: string, notes: string) => void;
  clear: () => void;
  count: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const STORAGE_KEY = 'lh-performance:quote-items';

export const QuoteProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<QuoteItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as QuoteItem[]) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const add = useCallback<QuoteContextValue['add']>((item) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === item.slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === item.slug ? { ...i, quantity: i.quantity + (item.quantity ?? 1) } : i
        );
      }
      return [...prev, { slug: item.slug, name: item.name, quantity: item.quantity ?? 1, notes: item.notes }];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: Math.max(1, quantity) } : i))
    );
  }, []);

  const updateNotes = useCallback((slug: string, notes: string) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, notes } : i)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      add,
      remove,
      updateQuantity,
      updateNotes,
      clear,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      drawerOpen,
      setDrawerOpen,
    }),
    [items, add, remove, updateQuantity, updateNotes, clear, drawerOpen]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
};

export const useQuote = () => {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider');
  return ctx;
};
