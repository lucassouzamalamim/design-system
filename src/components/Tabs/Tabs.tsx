import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  /** Tab items */
  items: TabItem[];
  /** Controlled active tab */
  value?: string;
  /** Default active tab */
  defaultValue?: string;
  /** Change handler */
  onValueChange?: (value: string) => void;
  /** Additional className for root */
  className?: string;
}

export function Tabs({ items, value, defaultValue, onValueChange, className }: TabsProps) {
  const firstValue = items[0]?.value;

  return (
    <RadixTabs.Root
      value={value}
      defaultValue={defaultValue ?? firstValue}
      onValueChange={onValueChange}
      className={cn('flex flex-col', className)}
    >
      <RadixTabs.List
        className={cn(
          'flex items-center',
          'border-b border-[var(--border-color)]',
          'gap-0 -mb-px'
        )}
        aria-label="Navigation tabs"
      >
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              'relative flex items-center gap-1.5',
              'h-9 px-4 text-sm font-[500]',
              'text-[var(--muted)] border-b-2 border-transparent',
              'transition-colors duration-150 cursor-pointer select-none',
              'hover:text-[var(--ink)]',
              'data-[state=active]:text-[var(--ink)] data-[state=active]:border-[var(--primary)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2',
              'disabled:opacity-40 disabled:cursor-not-allowed'
            )}
          >
            {item.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>

      {items.map((item) => (
        <RadixTabs.Content
          key={item.value}
          value={item.value}
          className={cn(
            'pt-4 outline-none',
            'data-[state=inactive]:hidden'
          )}
        >
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
