"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CustomerDetails, OrderLine } from "@/lib/types/product";
import { getProductById } from "@/lib/products";
import { isOrderableProduct } from "@/lib/product-utils";

const STORAGE_KEY = "proactive-order-v1";

const emptyCustomer: CustomerDetails = {
  fullName: "",
  phone: "",
  company: "",
  city: "",
  notes: "",
};

type OrderState = {
  lines: OrderLine[];
  customer: CustomerDetails;
};

type OrderContextValue = {
  lines: OrderLine[];
  customer: CustomerDetails;
  totalItems: number;
  pricedSubtotal: number;
  addToOrder: (productId: string, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromOrder: (productId: string) => void;
  setCustomerField: <K extends keyof CustomerDetails>(
    field: K,
    value: CustomerDetails[K],
  ) => void;
  clearOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

function loadState(): OrderState {
  if (typeof window === "undefined") {
    return { lines: [], customer: emptyCustomer };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lines: [], customer: emptyCustomer };
    const parsed = JSON.parse(raw) as OrderState;
    return {
      lines: Array.isArray(parsed.lines) ? parsed.lines : [],
      customer: { ...emptyCustomer, ...parsed.customer },
    };
  } catch {
    return { lines: [], customer: emptyCustomer };
  }
}

function persistState(state: OrderState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* quota / private mode */
  }
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OrderState>({
    lines: [],
    customer: emptyCustomer,
  });
  const [hydrated, setHydrated] = useState(false);

  // Hydrate order from localStorage after mount (avoids SSR mismatch).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only hydration
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) persistState(state);
  }, [state, hydrated]);

  const addToOrder = useCallback((productId: string, quantity: number) => {
    const product = getProductById(productId);
    if (!product || !isOrderableProduct(product)) return;

    const qty = Math.max(1, quantity);
    setState((prev) => {
      const existing = prev.lines.find((l) => l.productId === productId);
      if (existing) {
        return {
          ...prev,
          lines: prev.lines.map((l) =>
            l.productId === productId
              ? { ...l, quantity: l.quantity + qty }
              : l,
          ),
        };
      }
      return {
        ...prev,
        lines: [...prev.lines, { productId, quantity: qty }],
      };
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const qty = Math.max(1, quantity);
    setState((prev) => ({
      ...prev,
      lines: prev.lines.map((l) =>
        l.productId === productId ? { ...l, quantity: qty } : l,
      ),
    }));
  }, []);

  const removeFromOrder = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      lines: prev.lines.filter((l) => l.productId !== productId),
    }));
  }, []);

  const setCustomerField = useCallback(
    <K extends keyof CustomerDetails>(field: K, value: CustomerDetails[K]) => {
      setState((prev) => ({
        ...prev,
        customer: { ...prev.customer, [field]: value },
      }));
    },
    [],
  );

  const clearOrder = useCallback(() => {
    setState({ lines: [], customer: emptyCustomer });
  }, []);

  const totalItems = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.quantity, 0),
    [state.lines],
  );

  const pricedSubtotal = useMemo(() => {
    return state.lines.reduce((sum, line) => {
      const product = getProductById(line.productId);
      if (product?.hasPrice && product.price != null) {
        return sum + product.price * line.quantity;
      }
      return sum;
    }, 0);
  }, [state.lines]);

  const value = useMemo(
    () => ({
      lines: state.lines,
      customer: state.customer,
      totalItems,
      pricedSubtotal,
      addToOrder,
      updateQuantity,
      removeFromOrder,
      setCustomerField,
      clearOrder,
    }),
    [
      state.lines,
      state.customer,
      totalItems,
      pricedSubtotal,
      addToOrder,
      updateQuantity,
      removeFromOrder,
      setCustomerField,
      clearOrder,
    ],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within OrderProvider");
  }
  return ctx;
}
