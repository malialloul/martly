import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { colorArg, sizeArg } from '@/stories/argTypes';
import { Switch } from './Switch';

const meta = {
  title: 'UI/Switch',
  component: Switch,
  args: { label: 'WhatsApp updates', hint: 'Applies right away.', checked: false, color: 'primary', size: 'md', labelPosition: 'left', onLabel: '', offLabel: '', disabled: false },
  argTypes: { color: colorArg, size: sizeArg, labelPosition: { control: 'inline-radio', options: ['left', 'right'] }, onChange: { control: false }, defaultChecked: { control: false } },
  render: function R(args) {
    const [on, setOn] = useState(!!args.checked);
    useEffect(() => setOn(!!args.checked), [args.checked]);
    return <div style={{ maxWidth: 460 }}><Switch {...args} onLabel={args.onLabel || undefined} offLabel={args.offLabel || undefined} checked={on} onChange={setOn} /></div>;
  },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const PauseOrders: Story = { args: { label: 'Pause orders', hint: 'Customers can still browse.', color: 'warning', checked: true, onLabel: 'ON', offLabel: 'OFF' } };
