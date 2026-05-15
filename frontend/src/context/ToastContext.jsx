import { createContext, useContext, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext(null);
let toastCounter = 0;

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  const showToast = ({ title, message, type = "info" }) => {
    const id = ++toastCounter;
    setToasts((current) => [...current, { id, title, message, type }]);
    window.setTimeout(() => removeToast(id), 3800);
  };

  const value = useMemo(
    () => ({
      success: (title, message) => showToast({ title, message, type: "success" }),
      error: (title, message) => showToast({ title, message, type: "error" }),
      info: (title, message) => showToast({ title, message, type: "info" })
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => {
          const ToastIcon = iconMap[toast.type] || Info;

          return (
            <div className={`toast toast-${toast.type}`} key={toast.id} role="status">
              <ToastIcon size={18} />
              <div>
                <strong>{toast.title}</strong>
                {toast.message ? <span>{toast.message}</span> : null}
              </div>
              <button type="button" onClick={() => removeToast(toast.id)} title="Dismiss">
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
