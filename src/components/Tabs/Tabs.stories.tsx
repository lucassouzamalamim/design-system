import type { Meta, StoryObj } from '@storybook/react';
import { LayoutDashboard, Settings, Users } from 'lucide-react';
import { Tabs } from './Tabs';

const BASIC_ITEMS = [
  {
    value: 'overview',
    label: 'Overview',
    content: (
      <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
        This is the overview tab content. Summarize key metrics and status here.
      </p>
    ),
  },
  {
    value: 'members',
    label: 'Members',
    content: (
      <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
        Manage team members and their roles.
      </p>
    ),
  },
  {
    value: 'settings',
    label: 'Settings',
    content: (
      <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
        Configure project settings and integrations.
      </p>
    ),
  },
  {
    value: 'archived',
    label: 'Archived',
    disabled: true,
    content: null,
  },
];

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Keyboard-navigable tabs built on Radix UI. Supports icons, disabled state, and controlled mode.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
  args: { items: BASIC_ITEMS, defaultValue: 'overview' },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {};

export const WithIcons: Story = {
  args: {
    items: [
      {
        value: 'dashboard',
        label: <><LayoutDashboard size={14} /> Dashboard</>,
        content: <p style={{ color: 'var(--muted)', fontSize: 14 }}>Dashboard content</p>,
      },
      {
        value: 'team',
        label: <><Users size={14} /> Team</>,
        content: <p style={{ color: 'var(--muted)', fontSize: 14 }}>Team content</p>,
      },
      {
        value: 'config',
        label: <><Settings size={14} /> Settings</>,
        content: <p style={{ color: 'var(--muted)', fontSize: 14 }}>Settings content</p>,
      },
    ],
  },
};
