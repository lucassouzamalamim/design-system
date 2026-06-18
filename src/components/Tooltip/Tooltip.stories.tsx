import type { Meta, StoryObj } from '@storybook/react';
import { Info, Keyboard } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Contextual tooltip built on Radix UI. Dismisses on Escape and manages its own open state.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    delayDuration: { control: 'number' },
    content: { control: 'text' },
  },
  args: { content: 'Helpful tooltip', side: 'top' },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="secondary" iconLeft={<Info size={14} />}>
        Hover me
      </Button>
    </Tooltip>
  ),
};

export const Sides: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto auto auto', gap: 16, placeItems: 'center', padding: 40 }}>
      <span />
      <Tooltip content="Top tooltip" side="top">
        <Button variant="secondary" size="sm">Top</Button>
      </Tooltip>
      <span />
      <Tooltip content="Left tooltip" side="left">
        <Button variant="secondary" size="sm">Left</Button>
      </Tooltip>
      <span />
      <Tooltip content="Right tooltip" side="right">
        <Button variant="secondary" size="sm">Right</Button>
      </Tooltip>
      <span />
      <Tooltip content="Bottom tooltip" side="bottom">
        <Button variant="secondary" size="sm">Bottom</Button>
      </Tooltip>
      <span />
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Tooltip content="Keyboard shortcut: ⌘K" side="bottom">
      <button
        aria-label="Open command palette"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: 32, height: 32, border: '1px solid var(--border-color)',
          borderRadius: 6, background: 'var(--surface)', cursor: 'pointer', color: 'var(--muted)',
        }}
      >
        <Keyboard size={14} />
      </button>
    </Tooltip>
  ),
};

export const NoDelay: Story = {
  render: () => (
    <Tooltip content="Instant tooltip" delayDuration={0}>
      <Button variant="ghost" size="sm">No delay</Button>
    </Tooltip>
  ),
};
