import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './Table';
import { Badge } from '../Badge/Badge';
import { Avatar } from '../Avatar/Avatar';

type Member = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'pending' | 'inactive';
};

const MEMBERS: Member[] = [
  { id: 1, name: 'Alice Brown', email: 'alice@forge.dev', role: 'Admin', status: 'active' },
  { id: 2, name: 'Bob Chen', email: 'bob@forge.dev', role: 'Member', status: 'active' },
  { id: 3, name: 'Clara Davis', email: 'clara@forge.dev', role: 'Member', status: 'pending' },
  { id: 4, name: 'David Evans', email: 'david@forge.dev', role: 'Viewer', status: 'inactive' },
];

const statusVariant: Record<Member['status'], 'positive' | 'warning' | 'default'> = {
  active: 'positive',
  pending: 'warning',
  inactive: 'default',
};

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Responsive data table with typed columns, custom cell renderers, and empty state.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
  render: () => (
    <Table<Member>
      caption="Team members"
      getRowKey={(row) => row.id}
      columns={[
        {
          key: 'name',
          header: 'Name',
          cell: (row) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar fallback={row.name.slice(0, 2)} size="sm" alt={row.name} />
              <span style={{ fontWeight: 500 }}>{row.name}</span>
            </div>
          ),
        },
        { key: 'email', header: 'Email', cell: (row) => <span style={{ color: 'var(--muted)' }}>{row.email}</span> },
        { key: 'role', header: 'Role' },
        {
          key: 'status',
          header: 'Status',
          align: 'right',
          cell: (row) => (
            <Badge variant={statusVariant[row.status]} pill>
              {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
            </Badge>
          ),
        },
      ]}
      data={MEMBERS}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <Table<Member>
      columns={[
        { key: 'name', header: 'Name' },
        { key: 'email', header: 'Email' },
        { key: 'role', header: 'Role' },
        { key: 'status', header: 'Status' },
      ]}
      data={[]}
      emptyState="No members yet. Invite someone to get started."
    />
  ),
};
