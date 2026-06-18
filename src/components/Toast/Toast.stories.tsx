import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';
import { Button } from '../Button/Button';

const meta: Meta = {
  title: 'Components/Toast',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Notification toasts built on Radix UI Toast. Use ToastProvider at the root and useToast() hook to trigger.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function ToastDemo() {
  const { addToast } = useToast();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => addToast({ title: 'Changes saved', description: 'Your profile has been updated.' })}
      >
        Default toast
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => addToast({ title: 'Deployed successfully', description: 'Production is live.', variant: 'positive' })}
      >
        Success toast
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => addToast({ title: 'Build failed', description: 'Check the logs for details.', variant: 'negative' })}
      >
        Error toast
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => addToast({ title: 'Rate limit approaching', description: '85% of monthly quota used.', variant: 'warning' })}
      >
        Warning toast
      </Button>
    </div>
  );
}

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};
