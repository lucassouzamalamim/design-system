import { forwardRef, useId } from 'react';
import * as RadixSwitch from '@radix-ui/react-switch';
import { cn } from '../../lib/utils';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps {
  /** Visible label */
  label?: string;
  /** Helper text below label */
  description?: string;
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state */
  defaultChecked?: boolean;
  /** Change handler */
  onCheckedChange?: (checked: boolean) => void;
  /** Size of the toggle */
  size?: SwitchSize;
  /** Disable the switch */
  disabled?: boolean;
  /** HTML id */
  id?: string;
  /** Additional className */
  className?: string;
}

const trackStyles: Record<SwitchSize, string> = {
  sm: 'w-8 h-[18px]',
  md: 'w-10 h-[22px]',
};

const thumbStyles: Record<SwitchSize, string> = {
  sm: 'w-3.5 h-3.5 data-[state=checked]:translate-x-[14px]',
  md: 'w-[18px] h-[18px] data-[state=checked]:translate-x-[18px]',
};

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    { label, description, checked, defaultChecked, onCheckedChange, size = 'md', disabled, id, className },
    ref
  ) => {
    const generatedId = useId();
    const switchId = id ?? generatedId;
    const descId = `${switchId}-desc`;

    return (
      <div className={cn('flex items-start gap-3', className)}>
        <RadixSwitch.Root
          ref={ref}
          id={switchId}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          aria-describedby={description ? descId : undefined}
          className={cn(
            'relative inline-flex shrink-0 items-center',
            'rounded-full bg-[var(--border-color)]',
            'transition-colors duration-200 cursor-pointer',
            'data-[state=checked]:bg-[var(--primary)]',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            trackStyles[size]
          )}
        >
          <RadixSwitch.Thumb
            className={cn(
              'block rounded-full bg-white shadow-sm',
              'translate-x-[2px]',
              'transition-transform duration-200 ease-spring',
              thumbStyles[size]
            )}
          />
        </RadixSwitch.Root>

        {(label || description) && (
          <div className="flex flex-col gap-0.5 pt-px">
            {label && (
              <label
                htmlFor={switchId}
                className={cn(
                  'text-sm font-[500] text-[var(--ink)] leading-none cursor-pointer select-none',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p id={descId} className="text-xs text-[var(--muted)] leading-none mt-0.5">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
