import * as RadixDialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface DialogProps {
  /** Whether the dialog is open (controlled) */
  open?: boolean;
  /** Default open state for uncontrolled usage */
  defaultOpen?: boolean;
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Trigger element */
  trigger?: React.ReactNode;
  /** Dialog title (required for accessibility) */
  title: string;
  /** Optional description */
  description?: string;
  /** Dialog body content */
  children?: React.ReactNode;
  /** Footer content (e.g., action buttons) */
  footer?: React.ReactNode;
  /** Width of the dialog */
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
};

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  size = 'md',
}: DialogProps) {
  return (
    <RadixDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}

      <RadixDialog.Portal>
        <RadixDialog.Overlay
          className={cn(
            'fixed inset-0 z-50 bg-black/40 backdrop-blur-sm',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
          )}
        />

        <RadixDialog.Content
          className={cn(
            'fixed left-1/2 top-1/2 z-50 w-[calc(100vw-32px)]',
            '-translate-x-1/2 -translate-y-1/2',
            'bg-[var(--surface)] border border-[var(--border-color)]',
            'rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)]',
            'p-6 outline-none',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
            'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
            sizeStyles[size]
          )}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <RadixDialog.Title className="font-display text-base font-[700] text-[var(--ink)] tracking-[-0.02em]">
                {title}
              </RadixDialog.Title>
              {description && (
                <RadixDialog.Description className="text-sm text-[var(--muted)] mt-1 leading-relaxed">
                  {description}
                </RadixDialog.Description>
              )}
            </div>

            <RadixDialog.Close
              className={cn(
                'shrink-0 flex items-center justify-center',
                'w-7 h-7 rounded-[var(--radius-sm)]',
                'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)]',
                'transition-colors duration-100',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]'
              )}
              aria-label="Close dialog"
            >
              <X size={14} />
            </RadixDialog.Close>
          </div>

          {/* Body */}
          {children && (
            <div className="text-sm text-[var(--ink)] leading-relaxed">
              {children}
            </div>
          )}

          {/* Footer */}
          {footer && (
            <div className="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-[var(--border-color)]">
              {footer}
            </div>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
