import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Multi-line text input with label, helper text, error state, and optional character count.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Bio',
    placeholder: 'Tell us a bit about yourself…',
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: 'Max 280 characters.' },
};

export const WithError: Story = {
  args: { error: 'Bio is required.', value: '' },
};

export const WithCharCount: Story = {
  args: {
    maxLength: 280,
    showCount: true,
    defaultValue: 'Building beautiful UIs.',
    helperText: 'Displayed on your public profile.',
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'This field is locked.' },
};
