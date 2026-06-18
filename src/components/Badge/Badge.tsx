import { cn } from '../../lib/utils';

export type BadgeVariant = 'default' | 'primary' | 'positive' | 'negative' | 'warning' | 'accent';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  /** Visual style */
  variant?: BadgeVariant;
  /** Size */
  size?: BadgeSize;
  /** Icon displayed before the label */
  icon?: React.ReactNode;
  /** Makes the badge a rounded pill */
  pill?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-[var(--bg)] text-[var(--muted)] border border-[var(--border-color)]',
  primary: 'bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary)] border-opacity-20',
  positive: 'bg-[var(--positive-subtle)] text-[var(--positive)] border border-[var(--positive)] border-opacity-20',
  negative: 'bg-[var(--negative-subtle)] text-[var(--negative)] border border-[var(--negative)] border-opacity-20',
  warning: 'bg-[var(--warning-subtle)] text-[var(--warning)] border border-[var(--warning)] border-opacity-20',
  accent: 'bg-[var(--accent)] text-white border border-transparent',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'h-5 px-1.5 text-[11px] gap-1',
  md: 'h-6 px-2 text-xs gap-1.5',
};

export function Badge({
  variant = 'default',
  size = 'md',
  icon,
  pill = false,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-[600] tracking-wide',
        pill ? 'rounded-full' : 'rounded-[var(--radius-sm)]',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && (
        <span className="shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
