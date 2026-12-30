import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { colorArg, showcase, sizeArg } from '@/stories/argTypes';
import { Progress } from './Progress';

const meta = {
  title: 'UI/Progress',
  component: Progress,
  args: { value: 50, color: 'primary', size: 'sm', label: '4 of 8 joined', showValue: false, striped: false, animated: false },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } }, color: colorArg, size: sizeArg },
  render: args => <div style={{ maxWidth: 420 }}><Progress {...args} /></div>,
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Examples: Story = {
  parameters: showcase,
  render: () => <Stack maw={420}><Progress value={50} label="4 of 8 joined" /><Progress value={80} color="success" showValue size="md" /><Progress value={35} color="warning" striped animated size="lg" /></Stack>,
};
