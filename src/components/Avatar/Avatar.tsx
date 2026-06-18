import { cn } from '../../lib/utils';
import * as RadixAvatar from '@radix-ui/react-avatar';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  /** Image URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback text (initials) when image fails */
  fallback?: string;
  /** Size variant */
  size?: AvatarSize;
  /** Additional className */
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

const fallbackColors = [
  'bg-[#EEF0FC] text-[var(--primary)]',
  'bg-[#E6F4EE] text-[var(--positive)]',
  'bg-[#FDEAEA] text-[var(--negative)]',
  'bg-[var(--warning-subtle)] text-[var(--warning)]',
];

function getColorIndex(str?: string): number {
  if (!str) return 0;
  return str.charCodeAt(0) % fallbackColors.length;
}

export function Avatar({ src, alt = '', fallback, size = 'md', className }: AvatarProps) {
  return (
    <RadixAvatar.Root
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center',
        'rounded-full overflow-hidden select-none',
        'bg-[var(--bg)] border border-[var(--border-color)]',
        sizeStyles[size],
        className
      )}
    >
      <RadixAvatar.Image
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
      <RadixAvatar.Fallback
        className={cn(
          'flex items-center justify-center w-full h-full font-[600]',
          fallbackColors[getColorIndex(fallback)]
        )}
        delayMs={300}
      >
        {fallback?.slice(0, 2).toUpperCase() ?? '?'}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}

export interface AvatarGroupProps {
  /** List of avatars to show */
  avatars: AvatarProps[];
  /** Max number of avatars to show before showing +N */
  max?: number;
  /** Size for all avatars */
  size?: AvatarSize;
  /** Additional className */
  className?: string;
}

export function AvatarGroup({ avatars, max = 4, size = 'md', className }: AvatarGroupProps) {
  const visible = avatars.slice(0, max);
  const overflow = avatars.length - max;

  return (
    <div className={cn('flex items-center', className)}>
      {visible.map((avatar, i) => (
        <div
          key={i}
          className={cn('ring-2 ring-[var(--surface)] rounded-full', i > 0 && '-ml-2')}
        >
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          className={cn(
            'relative -ml-2 flex items-center justify-center rounded-full',
            'bg-[var(--bg)] border border-[var(--border-color)]',
            'ring-2 ring-[var(--surface)]',
            'font-[600] text-[var(--muted)]',
            sizeStyles[size]
          )}
          aria-label={`+${overflow} more`}
        >
          <span className="text-[10px]">+{overflow}</span>
        </div>
      )}
    </div>
  );
}
