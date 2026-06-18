import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Remove internal padding */
  noPadding?: boolean;
  /** Render as interactive (hover state) */
  interactive?: boolean;
}

export function Card({ noPadding, interactive, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-[var(--surface)] border border-[var(--border-color)] rounded-[var(--radius-lg)]',
        'shadow-[var(--shadow-sm)]',
        !noPadding && 'p-5',
        interactive && [
          'cursor-pointer transition-all duration-150',
          'hover:shadow-[var(--shadow-md)] hover:border-[var(--muted)]',
          'active:scale-[0.995]',
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-4',
        'pb-4 mb-4 border-b border-[var(--border-color)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function CardTitle({ className, children, ...props }: CardTitleProps) {
  return (
    <h3
      className={cn(
        'font-display text-base font-[700] text-[var(--ink)] tracking-[-0.02em] leading-none',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({ className, children, ...props }: CardDescriptionProps) {
  return (
    <p className={cn('text-sm text-[var(--muted)] leading-relaxed mt-0.5', className)} {...props}>
      {children}
    </p>
  );
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4',
        'pt-4 mt-4 border-t border-[var(--border-color)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
