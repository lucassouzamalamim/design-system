import { forwardRef, useId } from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

export interface SelectProps {
  /** Visible label above the select */
  label?: string;
  /** Placeholder shown when no value is selected */
  placeholder?: string;
  /** Flat list of options */
  options?: SelectOption[];
  /** Grouped options */
  groups?: SelectGroup[];
  /** Error message */
  error?: string;
  /** Helper text */
  helperText?: string;
  /** Controlled value */
  value?: string;
  /** Default value for uncontrolled usage */
  defaultValue?: string;
  /** Callback when value changes */
  onValueChange?: (value: string) => void;
  /** Disable the select */
  disabled?: boolean;
  /** Fill container width */
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      label,
      placeholder = 'Select an option',
      options = [],
      groups = [],
      error,
      helperText,
      value,
      defaultValue,
      onValueChange,
      disabled,
      fullWidth,
    },
    ref
  ) => {
    const id = useId();
    const helperId = `${id}-helper`;
    const hasError = Boolean(error);

    const allOptions: SelectOption[] =
      groups.length > 0 ? groups.flatMap((g) => g.options) : options;

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth && 'w-full')}>
        {label && (
          <label
            id={`${id}-label`}
            className="text-sm font-[500] text-[var(--ink)] leading-none select-none"
          >
            {label}
          </label>
        )}

        <RadixSelect.Root
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          disabled={disabled}
        >
          <RadixSelect.Trigger
            ref={ref}
            aria-labelledby={label ? `${id}-label` : undefined}
            aria-describedby={helperText || error ? helperId : undefined}
            aria-invalid={hasError}
            className={cn(
              'flex items-center justify-between h-9 px-3 w-full',
              'text-sm bg-[var(--surface)] text-[var(--ink)]',
              'border border-[var(--border-color)] rounded-[var(--radius-md)]',
              'transition-colors duration-150 cursor-pointer select-none',
              'hover:border-[var(--muted)]',
              'focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20',
              hasError && 'border-[var(--negative)]',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'data-[placeholder]:text-[var(--muted)]'
            )}
          >
            <RadixSelect.Value placeholder={placeholder} />
            <RadixSelect.Icon>
              <ChevronDown size={14} className="text-[var(--muted)]" />
            </RadixSelect.Icon>
          </RadixSelect.Trigger>

          <RadixSelect.Portal>
            <RadixSelect.Content
              position="popper"
              sideOffset={4}
              className={cn(
                'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden',
                'bg-[var(--surface)] border border-[var(--border-color)]',
                'rounded-[var(--radius-lg)] shadow-lg',
                'data-[state=open]:animate-in data-[state=closed]:animate-out',
                'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
                'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
                'data-[side=bottom]:slide-in-from-top-2'
              )}
            >
              <RadixSelect.ScrollUpButton className="flex items-center justify-center h-6 text-[var(--muted)]">
                <ChevronUp size={12} />
              </RadixSelect.ScrollUpButton>

              <RadixSelect.Viewport className="p-1">
                {groups.length > 0
                  ? groups.map((group) => (
                      <RadixSelect.Group key={group.label}>
                        <RadixSelect.Label className="px-2 py-1 text-xs font-[600] text-[var(--muted)] uppercase tracking-wider">
                          {group.label}
                        </RadixSelect.Label>
                        {group.options.map((opt) => (
                          <SelectItem key={opt.value} {...opt} />
                        ))}
                      </RadixSelect.Group>
                    ))
                  : allOptions.map((opt) => (
                      <SelectItem key={opt.value} {...opt} />
                    ))}
              </RadixSelect.Viewport>

              <RadixSelect.ScrollDownButton className="flex items-center justify-center h-6 text-[var(--muted)]">
                <ChevronDown size={12} />
              </RadixSelect.ScrollDownButton>
            </RadixSelect.Content>
          </RadixSelect.Portal>
        </RadixSelect.Root>

        {(helperText || error) && (
          <p
            id={helperId}
            className={cn(
              'text-xs leading-none',
              hasError ? 'text-[var(--negative)]' : 'text-[var(--muted)]'
            )}
            role={hasError ? 'alert' : undefined}
          >
            {error ?? helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

function SelectItem({ value, label, disabled }: SelectOption) {
  return (
    <RadixSelect.Item
      value={value}
      disabled={disabled}
      className={cn(
        'relative flex items-center h-8 px-2 pl-7 text-sm text-[var(--ink)]',
        'rounded-[var(--radius-sm)] cursor-pointer select-none outline-none',
        'data-[highlighted]:bg-[var(--bg)] data-[highlighted]:text-[var(--ink)]',
        'data-[disabled]:opacity-40 data-[disabled]:cursor-not-allowed',
        'transition-colors duration-100'
      )}
    >
      <RadixSelect.ItemIndicator className="absolute left-2 flex items-center">
        <Check size={12} className="text-[var(--primary)]" />
      </RadixSelect.ItemIndicator>
      <RadixSelect.ItemText>{label}</RadixSelect.ItemText>
    </RadixSelect.Item>
  );
}
