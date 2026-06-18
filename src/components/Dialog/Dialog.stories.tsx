import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible modal dialog built on Radix UI. Traps focus and supports keyboard dismissal.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    title: { control: 'text' },
    description: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: (args) => (
    <Dialog
      {...args}
      trigger={<Button>Open dialog</Button>}
      title="Confirm action"
      description="This action cannot be undone. Are you sure you want to proceed?"
      footer={
        <>
          <Button variant="secondary" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Confirm</Button>
        </>
      }
    />
  ),
};

export const Destructive: Story = {
  render: () => (
    <Dialog
      trigger={<Button variant="danger">Delete project</Button>}
      title="Delete project"
      description="This will permanently delete the project and all its data. This action cannot be undone."
      footer={
        <>
          <Button variant="secondary" size="sm">Cancel</Button>
          <Button variant="danger" size="sm">Delete forever</Button>
        </>
      }
    />
  ),
};

export const WithContent: Story = {
  render: () => (
    <Dialog
      trigger={<Button variant="secondary">Edit profile</Button>}
      title="Edit profile"
      description="Update your display name and bio."
      footer={
        <>
          <Button variant="secondary" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Save changes</Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>Name</label>
          <input
            style={{
              height: 36, padding: '0 12px', borderRadius: 6, border: '1px solid var(--border-color)',
              background: 'var(--surface)', color: 'var(--ink)', fontSize: 14, outline: 'none',
            }}
            defaultValue="Jane Doe"
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>Bio</label>
          <textarea
            rows={3}
            style={{
              padding: '8px 12px', borderRadius: 6, border: '1px solid var(--border-color)',
              background: 'var(--surface)', color: 'var(--ink)', fontSize: 14, outline: 'none', resize: 'vertical',
            }}
            defaultValue="Building beautiful UIs."
          />
        </div>
      </div>
    </Dialog>
  ),
};

export const Large: Story = {
  render: () => (
    <Dialog
      size="lg"
      trigger={<Button variant="secondary">Terms of service</Button>}
      title="Terms of Service"
      description="Please read the full terms before accepting."
      footer={
        <Button variant="primary" size="sm">I accept</Button>
      }
    >
      <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      </p>
    </Dialog>
  ),
};
