import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { cn } from "../lib/cn";

/**
 * Toast
 * -----
 * Bottom-right, auto-dismiss, success/error/info variants.
 *
 * Setup once at the app root:  <ToastProvider><App /></ToastProvider>
 * Usage anywhere inside:
 *   const { showToast } = useToast();
 *   showToast({ variant: "success", message: "Student saved" });
 */
type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: number;
  variant: ToastVariant;
  message: string;
}

interface ToastContextValue {
  showToast: (toast: { variant: ToastVariant; message: string }) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);
const ICONS: Record<ToastVariant, typeof CheckCircle2> = { success: CheckCircle2, error: XCircle, info: Info };
const STYLES: Record<ToastVariant, string> = {
  success: "border-success-500/30 bg-white text-neutral-900",
  error: "border-danger-500/30 bg-white text-neutral-900",
  info: "border-primary-500/30 bg-white text-neutral-900",
};
const ICON_COLORS: Record<ToastVariant, string> = {
  success: "text-success-500",
  error: "text-danger-500",
  info: "text-primary-600",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(({ variant, message }: { variant: ToastVariant; message: string }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, variant, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const dismiss = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.variant];
          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                "flex items-center gap-2 rounded-lg border px-4 py-3 text-sm shadow-sm",
                STYLES[toast.variant]
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", ICON_COLORS[toast.variant])} />
              <span className="flex-1">{toast.message}</span>
              <button onClick={() => dismiss(toast.id)} aria-label="Dismiss">
                <X className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}