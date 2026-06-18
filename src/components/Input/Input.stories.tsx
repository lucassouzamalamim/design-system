import type { Meta, StoryObj } from '@storybook/react';
import { Mail, Search as SearchIcon } from 'lucide-react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Text field with label, helper text, error state, and icon adornments.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: {
    helperText: 'We will never share your email.',
  },
};

export const WithError: Story = {
  args: {
    error: 'This email is already in use.',
    defaultValue: 'bad@email',
  },
};

export const WithLeftIcon: Story = {
  args: {
    leftAdornment: <Mail size={14} />,
    placeholder: 'you@example.com',
  },
};

export const SearchField: Story = {
  args: {
    label: 'Search',
    leftAdornment: <SearchIcon size={14} />,
    placeholder: 'Search components…',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'locked@example.com',
  },
};
