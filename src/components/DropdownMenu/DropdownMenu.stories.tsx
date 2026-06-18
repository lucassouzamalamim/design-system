import type { Meta, StoryObj } from '@storybook/react';
import { Copy, Edit2, ExternalLink, MoreHorizontal, Settings, Trash2, User } from 'lucide-react';
import { DropdownMenu } from './DropdownMenu';
import { Button } from '../Button/Button';

const meta: Meta<typeof DropdownMenu> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible dropdown menu built on Radix UI. Supports items, separators, labels, checkboxes, and radio groups.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  render: () => (
    <DropdownMenu
      trigger={<Button variant="secondary">Options</Button>}
      items={[
        { label: 'Edit', icon: <Edit2 size={13} />, shortcut: '⌘E' },
        { label: 'Duplicate', icon: <Copy size={13} />, shortcut: '⌘D' },
        { label: 'Open in new tab', icon: <ExternalLink size={13} /> },
        { type: 'separator' },
        { label: 'Delete', icon: <Trash2 size={13} />, destructive: true },
      ]}
    />
  ),
};

export const WithGroups: Story = {
  render: () => (
    <DropdownMenu
      trigger={
        <button
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 32, height: 32, borderRadius: 6, border: '1px solid var(--border-color)',
            background: 'var(--surface)', cursor: 'pointer', color: 'var(--muted)',
          }}
          aria-label="More options"
        >
          <MoreHorizontal size={14} />
        </button>
      }
      items={[
        { type: 'label', label: 'Account' },
        { label: 'Profile', icon: <User size={13} /> },
        { label: 'Settings', icon: <Settings size={13} />, shortcut: '⌘,' },
        { type: 'separator' },
        { label: 'Sign out', destructive: true },
      ]}
    />
  ),
};

export const WithCheckboxes: Story = {
  render: () => (
    <DropdownMenu
      trigger={<Button variant="secondary" size="sm">View</Button>}
      items={[
        { type: 'label', label: 'Columns' },
        {
          type: 'checkbox',
          label: 'Status',
          checked: true,
          onCheckedChange: () => {},
        },
        {
          type: 'checkbox',
          label: 'Priority',
          checked: false,
          onCheckedChange: () => {},
        },
        {
          type: 'checkbox',
          label: 'Assignee',
          checked: true,
          onCheckedChange: () => {},
        },
      ]}
    />
  ),
};
