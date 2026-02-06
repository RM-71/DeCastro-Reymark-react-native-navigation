import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type ToastPayload = {
  title: string;
  message?: string;
  durationMs?: number;
  actionLabel?: string;
  onAction?: () => void;
};

type ToastState = (ToastPayload & { id: number }) | null;

type ToastContextValue = {
  toast: ToastState;
  showToast: (payload: ToastPayload) => void;
  hideToast: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastState>(null);
  const idRef = useRef(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setToast(null);
  }, []);

  const showToast = useCallback(
    (payload: ToastPayload) => {
      if (timerRef.current) clearTimeout(timerRef.current);

      const id = idRef.current++;
      const durationMs = payload.durationMs ?? 1800;

      setToast({ ...payload, id });

      timerRef.current = setTimeout(() => {
        setToast((t) => (t?.id === id ? null : t));
        timerRef.current = null;
      }, durationMs);
    },
    []
  );

  const value = useMemo(() => ({ toast, showToast, hideToast }), [toast, showToast, hideToast]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
