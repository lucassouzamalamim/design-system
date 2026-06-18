import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Inline alert banners for communicating status, warnings, or errors.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['info', 'positive', 'negative', 'warning'] },
    dismissible: { control: 'boolean' },
    title: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'This is an alert message with important information.',
    variant: 'info',
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    title: 'Heads up',
    children: 'You have a scheduled maintenance window tonight at 2:00 AM UTC.',
  },
};

export const Positive: Story = {
  args: {
    variant: 'positive',
    title: 'Deployment successful',
    children: 'Your changes are live. The deployment took 42 seconds.',
  },
};

export const Negative: Story = {
  args: {
    variant: 'negative',
    title: 'Build failed',
    children: 'The build failed due to a TypeScript error in Button.tsx on line 32.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Storage almost full',
    children: 'You are using 92% of your 50 GB quota. Upgrade to avoid service interruption.',
  },
};

export const Dismissible: Story = {
  args: {
    title: 'New feature available',
    children: 'Dark mode is now supported. Toggle it in your settings.',
    dismissible: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Alert variant="info" title="Info">Informational message.</Alert>
      <Alert variant="positive" title="Success">Action completed successfully.</Alert>
      <Alert variant="warning" title="Warning">Please review before continuing.</Alert>
      <Alert variant="negative" title="Error">Something went wrong.</Alert>
    </div>
  ),
};
