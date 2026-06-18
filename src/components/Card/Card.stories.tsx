import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from './Card';
import { Button } from '../Button/Button';
import { Badge } from '../Badge/Badge';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Container card with optional header, footer, and interactive hover state.',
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
  argTypes: {
    noPadding: { control: 'boolean' },
    interactive: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <p style={{ color: 'var(--ink)', fontSize: 14 }}>
        A simple card with default padding and surface background.
      </p>
    </Card>
  ),
};

export const WithHeaderAndFooter: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Project Overview</CardTitle>
          <CardDescription>Last updated 3 hours ago.</CardDescription>
        </div>
        <Badge variant="positive">Active</Badge>
      </CardHeader>
      <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
        This project contains 12 components across 4 categories, with 94% test coverage.
      </p>
      <CardFooter>
        <Button variant="secondary" size="sm">View details</Button>
        <Button variant="primary" size="sm">Deploy</Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {['Design System', 'API Gateway', 'Auth Service'].map((name) => (
        <Card key={name} interactive>
          <CardTitle>{name}</CardTitle>
          <CardDescription>Click to open the project workspace.</CardDescription>
        </Card>
      ))}
    </div>
  ),
};
