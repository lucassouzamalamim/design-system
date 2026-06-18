import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarGroup } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'User avatar with image, fallback initials, and group stacking.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    src: { control: 'text' },
    fallback: { control: 'text' },
    alt: { control: 'text' },
  },
  args: { fallback: 'JD', alt: 'Jane Doe' },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithFallback: Story = {};

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=47',
    alt: 'User avatar',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} size={size} fallback="JD" alt="Jane Doe" />
      ))}
    </div>
  ),
};

export const FallbackColors: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Avatar fallback="AB" alt="AB" />
      <Avatar fallback="CD" alt="CD" />
      <Avatar fallback="EF" alt="EF" />
      <Avatar fallback="GH" alt="GH" />
    </div>
  ),
};

export const Group: StoryObj<typeof AvatarGroup> = {
  render: () => (
    <AvatarGroup
      max={4}
      avatars={[
        { fallback: 'AB', alt: 'Alice Brown' },
        { fallback: 'CD', alt: 'Charlie Davis' },
        { src: 'https://i.pravatar.cc/150?img=47', alt: 'User' },
        { fallback: 'EF', alt: 'Eve Fox' },
        { fallback: 'GH', alt: 'George Hill' },
        { fallback: 'IJ', alt: 'Ivan Jones' },
      ]}
    />
  ),
};
