import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible checkbox with label, description, error, and indeterminate state.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'select', options: [true, false, 'indeterminate'] },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
  },
  args: {
    label: 'Accept terms and conditions',
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};

export const Checked: Story = { args: { checked: true } };

export const Indeterminate: Story = { args: { checked: 'indeterminate', label: 'Select all' } };

export const WithDescription: Story = {
  args: {
    label: 'Marketing emails',
    description: 'Receive weekly product updates and offers.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Accept terms',
    error: 'You must accept the terms to continue.',
  },
};

export const Disabled: Story = { args: { disabled: true, label: 'Unavailable option' } };

export const DisabledChecked: Story = {
  args: { disabled: true, checked: true, label: 'Pre-selected option' },
};
