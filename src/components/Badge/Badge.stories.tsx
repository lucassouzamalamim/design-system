import type { Meta, StoryObj } from '@storybook/react';
import { CheckCircle, AlertCircle, Zap } from 'lucide-react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Status badges and tags. Use to communicate state, category, or metadata.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'positive', 'negative', 'warning', 'accent'] },
    size: { control: 'select', options: ['sm', 'md'] },
    pill: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: { children: 'Badge', variant: 'default', size: 'md' },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Primary: Story = { args: { variant: 'primary', children: 'New' } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="positive">Active</Badge>
      <Badge variant="negative">Error</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="accent">New</Badge>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="positive" icon={<CheckCircle size={10} />}>Deployed</Badge>
      <Badge variant="negative" icon={<AlertCircle size={10} />}>Failed</Badge>
      <Badge variant="accent" icon={<Zap size={10} />}>Pro</Badge>
    </div>
  ),
};

export const Pills: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="positive" pill>Online</Badge>
      <Badge variant="negative" pill>Offline</Badge>
      <Badge variant="warning" pill>Pending</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Badge size="sm" variant="primary">Small</Badge>
      <Badge size="md" variant="primary">Medium</Badge>
    </div>
  ),
};
