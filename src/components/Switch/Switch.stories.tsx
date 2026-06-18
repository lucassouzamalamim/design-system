import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Toggle switch built on Radix UI. Use for binary settings that take effect immediately.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md'] },
    label: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    label: 'Enable notifications',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const Checked: Story = { args: { checked: true } };

export const Small: Story = { args: { size: 'sm', label: 'Compact toggle' } };

export const WithDescription: Story = {
  args: {
    label: 'Dark mode',
    description: 'Apply a dark theme across the entire interface.',
    defaultChecked: true,
  },
};

export const Disabled: Story = { args: { disabled: true, label: 'Unavailable setting' } };

export const DisabledChecked: Story = {
  args: { disabled: true, checked: true, label: 'Locked active setting' },
};
