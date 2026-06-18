import { X, Info, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export type AlertVariant = 'info' | 'positive' | 'negative' | 'warning';

export interface AlertProps {
  /** Visual style */
  variant?: AlertVariant;
  /** Alert title */
  title?: string;
  /** Alert body */
  children: React.ReactNode;
  /** Allow dismissal */
  dismissible?: boolean;
  /** Called when alert is dismissed */
  onDismiss?: () => void;
  /** Additional className */
  className?: string;
}

const variantConfig: Record<AlertVariant, {
  root: string;
  icon: React.ElementType;
  iconColor: string;
  title: string;
}> = {
  info: {
    root: 'bg-[var(--primary-subtle)] border-[var(--primary)] border-opacity-25',
    icon: Info,
    iconColor: 'text-[var(--primary)]',
    title: 'text-[var(--primary)]',
  },
  positive: {
    root: 'bg-[var(--positive-subtle)] border-[var(--positive)] border-opacity-25',
    icon: CheckCircle,
    iconColor: 'text-[var(--positive)]',
    title: 'text-[var(--positive)]',
  },
  negative: {
    root: 'bg-[var(--negative-subtle)] border-[var(--negative)] border-opacity-25',
    icon: AlertCircle,
    iconColor: 'text-[var(--negative)]',
    title: 'text-[var(--negative)]',
  },
  warning: {
    root: 'bg-[var(--warning-subtle)] border-[var(--warning)] border-opacity-25',
    icon: AlertTriangle,
    iconColor: 'text-[var(--warning)]',
    title: 'text-[var(--warning)]',
  },
};

export function Alert({
  variant = 'info',
  title,
  children,
  dismissible,
  onDismiss,
  className,
}: AlertProps) {
  const [dismissed, setDismissed] = useState(false);
  const config = variantConfig[variant];
  const Icon = config.icon;

  if (dismissed) return null;

  function handleDismiss() {
    setDismissed(true);
    onDismiss?.();
  }

  return (
    <div
      role="alert"
      className={cn(
        'flex gap-3 p-4 border rounded-[var(--radius-lg)]',
        config.root,
        className
      )}
    >
      <span className={cn('shrink-0 mt-0.5', config.iconColor)} aria-hidden>
        <Icon size={16} />
      </span>

      <div className="flex-1 min-w-0">
        {title && (
          <p className={cn('text-sm font-[600] leading-none mb-1', config.title)}>
            {title}
          </p>
        )}
        <div className="text-sm text-[var(--ink)] leading-relaxed">
          {children}
        </div>
      </div>

      {dismissible && (
        <button
          onClick={handleDismiss}
          aria-label="Dismiss alert"
          className={cn(
            'shrink-0 flex items-center justify-center',
            'w-6 h-6 -mt-0.5 -mr-1',
            'rounded-[var(--radius-sm)]',
            'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-black/5',
            'transition-colors duration-100',
            'focus-visible:outline-2 focus-visible:outline-[var(--primary)]'
          )}
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
