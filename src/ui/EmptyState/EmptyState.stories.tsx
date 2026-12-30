import type { Meta, StoryObj } from '@storybook/react-vite';
import { colorArg, iconArg } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { EmptyState } from './EmptyState';

const meta = {
  title: 'UI/EmptyState',
  component: EmptyState,
  args: { title: 'No posts of this type', description: 'Try another type or clear the filters.', icon: 'filter', size: 'md', color: undefined, align: 'center', action: 'Show all posts' as never },
  argTypes: {
    icon: iconArg, color: { ...colorArg, options: [undefined, ...colorArg.options] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, align: { control: 'inline-radio', options: ['center', 'left'] },
    action: { control: 'text', description: 'Button text here; any element in code' },
  },
  render: args => <div style={{ maxWidth: 480 }}><Card><EmptyState {...args} action={args.action ? <Button>{args.action as string}</Button> : undefined} /></Card></div>,
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const NoAction: Story = { args: { action: undefined, icon: 'inbox', title: 'No orders yet', description: 'New orders show up here.' } };
