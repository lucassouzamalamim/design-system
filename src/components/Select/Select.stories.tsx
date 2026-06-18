import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const COUNTRIES = [
  { value: 'br', label: 'Brazil' },
  { value: 'us', label: 'United States' },
  { value: 'pt', label: 'Portugal' },
  { value: 'de', label: 'Germany' },
  { value: 'jp', label: 'Japan' },
];

const GROUPED = [
  {
    label: 'South America',
    options: [
      { value: 'br', label: 'Brazil' },
      { value: 'ar', label: 'Argentina' },
    ],
  },
  {
    label: 'Europe',
    options: [
      { value: 'pt', label: 'Portugal' },
      { value: 'de', label: 'Germany' },
      { value: 'fr', label: 'France' },
    ],
  },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible dropdown select built on Radix UI. Supports groups, error states, and keyboard navigation.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Country',
    options: COUNTRIES,
    placeholder: 'Select a country',
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: 'Your country of residence.' },
};

export const WithError: Story = {
  args: { error: 'Please select a country.' },
};

export const Grouped: Story = {
  args: { groups: GROUPED, options: undefined, label: 'Region' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'br' },
};
