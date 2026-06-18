import * as RadixDropdown from '@radix-ui/react-dropdown-menu';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface DropdownMenuItemBase {
  type?: 'item';
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  onSelect?: () => void;
  destructive?: boolean;
}

export interface DropdownMenuSeparatorItem {
  type: 'separator';
}

export interface DropdownMenuLabelItem {
  type: 'label';
  label: string;
}

export interface DropdownMenuCheckboxItem {
  type: 'checkbox';
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

export interface DropdownMenuRadioItem {
  type: 'radio';
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownMenuRadioGroup {
  type: 'radioGroup';
  value: string;
  onValueChange: (value: string) => void;
  items: DropdownMenuRadioItem[];
}

export type DropdownMenuItem =
  | DropdownMenuItemBase
  | DropdownMenuSeparatorItem
  | DropdownMenuLabelItem
  | DropdownMenuCheckboxItem
  | DropdownMenuRadioGroup;

export interface DropdownMenuProps {
  /** The trigger element */
  trigger: React.ReactNode;
  /** Menu items */
  items: DropdownMenuItem[];
  /** Open state (controlled) */
  open?: boolean;
  /** Default open */
  defaultOpen?: boolean;
  /** Change handler */
  onOpenChange?: (open: boolean) => void;
  /** Where the menu appears relative to trigger */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Alignment */
  align?: 'start' | 'center' | 'end';
}

const itemBase = cn(
  'relative flex items-center h-8 px-2 text-sm text-[var(--ink)]',
  'rounded-[var(--radius-sm)] cursor-pointer select-none outline-none',
  'data-[highlighted]:bg-[var(--bg)] data-[highlighted]:text-[var(--ink)]',
  'data-[disabled]:opacity-40 data-[disabled]:cursor-not-allowed',
  'transition-colors duration-100 gap-2'
);

export function DropdownMenu({
  trigger,
  items,
  open,
  defaultOpen,
  onOpenChange,
  side = 'bottom',
  align = 'start',
}: DropdownMenuProps) {
  return (
    <RadixDropdown.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <RadixDropdown.Trigger asChild>{trigger}</RadixDropdown.Trigger>

      <RadixDropdown.Portal>
        <RadixDropdown.Content
          side={side}
          align={align}
          sideOffset={4}
          className={cn(
            'z-50 min-w-[180px] overflow-hidden p-1',
            'bg-[var(--surface)] border border-[var(--border-color)]',
            'rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
            'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
            'data-[side=bottom]:slide-in-from-top-2',
            'data-[side=top]:slide-in-from-bottom-2'
          )}
        >
          {items.map((item, i) => {
            if (item.type === 'separator') {
              return (
                <RadixDropdown.Separator
                  key={i}
                  className="my-1 h-px bg-[var(--border-color)]"
                />
              );
            }

            if (item.type === 'label') {
              return (
                <RadixDropdown.Label
                  key={i}
                  className="px-2 py-1 text-xs font-[600] text-[var(--muted)] uppercase tracking-wider"
                >
                  {item.label}
                </RadixDropdown.Label>
              );
            }

            if (item.type === 'checkbox') {
              return (
                <RadixDropdown.CheckboxItem
                  key={i}
                  checked={item.checked}
                  onCheckedChange={item.onCheckedChange}
                  disabled={item.disabled}
                  className={cn(itemBase, 'pl-7')}
                >
                  <RadixDropdown.ItemIndicator className="absolute left-2">
                    <Check size={12} className="text-[var(--primary)]" />
                  </RadixDropdown.ItemIndicator>
                  {item.label}
                </RadixDropdown.CheckboxItem>
              );
            }

            if (item.type === 'radioGroup') {
              return (
                <RadixDropdown.RadioGroup
                  key={i}
                  value={item.value}
                  onValueChange={item.onValueChange}
                >
                  {item.items.map((radio) => (
                    <RadixDropdown.RadioItem
                      key={radio.value}
                      value={radio.value}
                      disabled={radio.disabled}
                      className={cn(itemBase, 'pl-7')}
                    >
                      <RadixDropdown.ItemIndicator className="absolute left-2">
                        <Circle size={8} className="text-[var(--primary)] fill-current" />
                      </RadixDropdown.ItemIndicator>
                      {radio.label}
                    </RadixDropdown.RadioItem>
                  ))}
                </RadixDropdown.RadioGroup>
              );
            }

            return (
              <RadixDropdown.Item
                key={i}
                disabled={item.disabled}
                onSelect={item.onSelect}
                className={cn(
                  itemBase,
                  item.destructive && 'text-[var(--negative)] data-[highlighted]:text-[var(--negative)]'
                )}
              >
                {item.icon && (
                  <span className="shrink-0 text-[var(--muted)]" aria-hidden>
                    {item.icon}
                  </span>
                )}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="ml-auto text-xs text-[var(--muted)] font-mono tracking-wider">
                    {item.shortcut}
                  </span>
                )}
                <ChevronRight size={12} className="ml-auto text-[var(--muted)] opacity-0" aria-hidden />
              </RadixDropdown.Item>
            );
          })}
        </RadixDropdown.Content>
      </RadixDropdown.Portal>
    </RadixDropdown.Root>
  );
}
