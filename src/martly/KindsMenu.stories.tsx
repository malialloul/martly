import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { iconArg } from '@/stories/argTypes';
import { KindsMenu } from './Filters';

const meta = {
  title: 'Martly/KindsMenu',
  component: KindsMenu,
  args: {
    label: 'Event', icon: 'cal', active: true, total: 3, value: [], onChange: () => {},
    kinds: [{ value: 'live_music', label: 'Live music' }, { value: 'watch_party', label: 'Match screening' }, { value: 'workshop', label: 'Workshop' }],
  },
  argTypes: { icon: iconArg, kinds: { control: 'object' }, total: { control: 'number' }, value: { control: false }, onChange: { control: false } },
  parameters: { docs: { description: { component: "A **Chip** that opens a multi-choice **Menu** of a post type's kinds. Picking every kind means all." } } },
  render: function R(args) { const [v, setV] = useState<string[]>([]); return <KindsMenu {...args} value={v} onChange={setV} />; },
} satisfies Meta<typeof KindsMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const NotActive: Story = { args: { active: false } };
