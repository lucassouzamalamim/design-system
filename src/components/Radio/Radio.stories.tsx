import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup } from './Radio';

const PLANS = [
  { value: 'free', label: 'Free', description: 'Up to 3 projects, 1 seat.' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects, up to 5 seats.' },
  { value: 'team', label: 'Team', description: 'Everything in Pro + SSO and audit logs.' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing.', disabled: true },
];

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/Radio',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible radio group built on Radix UI with vertical and horizontal layouts.',
      },
    },
  },
  tags: ['autodocs'],
  args: {
    label: 'Plan',
    options: PLANS,
    defaultValue: 'pro',
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {};

export const Horizontal: Story = {
  args: {
    label: 'Size',
    orientation: 'horizontal',
    options: [
      { value: 'sm', label: 'Small' },
      { value: 'md', label: 'Medium' },
      { value: 'lg', label: 'Large' },
    ],
    defaultValue: 'md',
  },
};

export const WithError: Story = {
  args: { defaultValue: undefined, error: 'Please select a plan.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'free' },
};
