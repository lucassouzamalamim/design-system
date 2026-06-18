import * as RadixTooltip from '@radix-ui/react-tooltip';
import { cn } from '../../lib/utils';

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

export interface TooltipProps {
  /** The element that triggers the tooltip */
  children: React.ReactNode;
  /** Tooltip label */
  content: React.ReactNode;
  /** Which side the tooltip appears on */
  side?: TooltipSide;
  /** Delay before showing (ms) */
  delayDuration?: number;
  /** Additional className for the tooltip box */
  className?: string;
}

export function Tooltip({
  children,
  content,
  side = 'top',
  delayDuration = 400,
  className,
}: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delayDuration}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>

        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={6}
            className={cn(
              'z-50 max-w-[200px] px-2.5 py-1.5',
              'bg-[var(--ink)] text-[var(--surface)] text-xs font-[500]',
              'rounded-[var(--radius-md)] leading-snug',
              'shadow-[var(--shadow-md)]',
              'will-change-transform',
              'data-[state=delayed-open]:data-[side=top]:animate-in',
              'data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=delayed-open]:fade-in-0',
              'data-[state=closed]:zoom-out-95 data-[state=delayed-open]:zoom-in-95',
              'data-[side=bottom]:slide-in-from-top-1',
              'data-[side=top]:slide-in-from-bottom-1',
              'data-[side=left]:slide-in-from-right-1',
              'data-[side=right]:slide-in-from-left-1',
              className
            )}
          >
            {content}
            <RadixTooltip.Arrow className="fill-[var(--ink)]" width={8} height={4} />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
