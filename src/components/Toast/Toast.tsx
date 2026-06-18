import { createContext, useContext, useState, useCallback, useId } from 'react';
import * as RadixToast from '@radix-ui/react-toast';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';

export type ToastVariant = 'default' | 'positive' | 'negative' | 'warning';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

const variantStyles: Record<ToastVariant, string> = {
  default: 'border-[var(--border-color)]',
  positive: 'border-[var(--positive)] border-opacity-30',
  negative: 'border-[var(--negative)] border-opacity-30',
  warning: 'border-[var(--warning)] border-opacity-30',
};

const iconMap: Record<ToastVariant, React.ElementType | null> = {
  default: Info,
  positive: CheckCircle,
  negative: AlertCircle,
  warning: AlertTriangle,
};

const iconColorMap: Record<ToastVariant, string> = {
  default: 'text-[var(--muted)]',
  positive: 'text-[var(--positive)]',
  negative: 'text-[var(--negative)]',
  warning: 'text-[var(--warning)]',
};

function ToastItem({ id, title, description, variant = 'default', duration = 4000 }: ToastItem) {
  const Icon = iconMap[variant];

  return (
    <RadixToast.Root
      duration={duration}
      className={cn(
        'group flex items-start gap-3',
        'bg-[var(--surface)] border rounded-[var(--radius-lg)]',
        'p-4 shadow-[var(--shadow-lg)]',
        'data-[state=open]:animate-in data-[state=closed]:animate-out',
        'data-[state=closed]:fade-out-80 data-[state=open]:fade-in-0',
        'data-[state=closed]:slide-out-to-right-full',
        'data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
        variantStyles[variant]
      )}
    >
      {Icon && (
        <span className={cn('mt-0.5 shrink-0', iconColorMap[variant])} aria-hidden>
          <Icon size={16} />
        </span>
      )}

      <div className="flex-1 min-w-0">
        <RadixToast.Title className="text-sm font-[600] text-[var(--ink)] leading-none">
          {title}
        </RadixToast.Title>
        {description && (
          <RadixToast.Description className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
            {description}
          </RadixToast.Description>
        )}
      </div>

      <RadixToast.Close
        aria-label="Dismiss notification"
        className={cn(
          'shrink-0 flex items-center justify-center',
          'w-6 h-6 rounded-[var(--radius-sm)] -mr-1 -mt-0.5',
          'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)]',
          'transition-colors duration-100',
          'opacity-0 group-hover:opacity-100 focus:opacity-100',
          'focus-visible:outline-2 focus-visible:outline-[var(--primary)]'
        )}
      >
        <X size={12} />
      </RadixToast.Close>
    </RadixToast.Root>
  );
}

export interface ToastProviderProps {
  children: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const seedId = useId();

  const addToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `${seedId}-${Date.now()}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, [seedId]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      <RadixToast.Provider swipeDirection="right">
        {children}

        <RadixToast.Viewport
          className={cn(
            'fixed bottom-4 right-4 z-[100]',
            'flex flex-col gap-2 w-[360px] max-w-[calc(100vw-32px)]',
            'outline-none'
          )}
        />

        {toasts.map((toast) => (
          <ToastItem key={toast.id} {...toast} />
        ))}
      </RadixToast.Provider>
    </ToastContext.Provider>
  );
}
