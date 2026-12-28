import React, { createContext, useContext, useState, useCallback } from 'react';
import { Sparkles } from 'lucide-react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [defaultEventType, setDefaultEventType] = useState('Destination Wedding');
  const [toast, setToast] = useState(null);

  const openConsultation = useCallback((eventType = 'Destination Wedding') => {
    setDefaultEventType(eventType);
    setConsultationOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setConsultationOpen(false);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__qeventsToastTimer);
    window.__qeventsToastTimer = window.setTimeout(() => setToast(null), 4200);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        consultationOpen,
        defaultEventType,
        openConsultation,
        closeConsultation,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Sparkles size={16} color="#F4AB6A" />
          <span>{toast}</span>
        </div>
      )}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used inside ModalProvider');
  return ctx;
}
