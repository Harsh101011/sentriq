'use client';
import { useState, useEffect, createContext, useContext, useCallback } from 'react';

const ToastContext = createContext(null);

let _addToast = null;

export function toast(message, type = 'info', duration = 4000) {
  if (_addToast) _addToast({ message, type, duration, id: Date.now() });
}
toast.success = (m, d) => toast(m, 'success', d);
toast.error   = (m, d) => toast(m, 'error', d);
toast.info    = (m, d) => toast(m, 'info', d);

export function Toaster() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((t) => {
    setToasts((prev) => [...prev, t]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== t.id)), t.duration || 4000);
  }, []);

  useEffect(() => { _addToast = addToast; return () => { _addToast = null; }; }, [addToast]);

  const icons = { success: '✓', error: '✕', info: 'ℹ' };

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span style={{ fontWeight: 700 }}>{icons[t.type]}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
