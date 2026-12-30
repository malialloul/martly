import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { useState } from 'react';
import { colorArg, iconArg, radiusArg, showcase } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { UI_COLORS } from '../color';
import { Alert } from './Alert';

const meta = {
  title: 'UI/Alert',
  component: Alert,
  args: { children: 'Orders are paused. You can still browse.', title: '', color: 'warning', variant: 'light', radius: 'md', icon: undefined },
  argTypes: { color: colorArg, variant: { control: 'inline-radio', options: ['light', 'filled', 'outline', 'default'] }, radius: radiusArg, icon: iconArg },
  render: function R(args) { const [open, setOpen] = useState(true); return <div style={{ maxWidth: 520 }}>{open ? <Alert {...args} title={args.title || undefined} onClose={() => setOpen(false)} /> : <Button variant="default" onClick={() => setOpen(true)}>Show again</Button>}</div>; },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithTitle: Story = { args: { title: 'Orders paused', color: 'danger', icon: 'alert' } };
export const AllColors: Story = { parameters: showcase, render: () => <Stack maw={520}>{UI_COLORS.map(c => <Alert key={c} color={c}>Alert in {c}</Alert>)}</Stack> };
