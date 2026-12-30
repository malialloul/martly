import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { colorArg, sizeArg } from '@/stories/argTypes';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  args: { label: 'Take reservations', hint: 'People can reserve a spot.', error: '', checked: true, indeterminate: false, color: 'primary', size: 'md', labelPosition: 'right', disabled: false },
  argTypes: { color: colorArg, size: sizeArg, labelPosition: { control: 'inline-radio', options: ['right', 'left'] }, error: { control: 'text' }, onChange: { control: false }, defaultChecked: { control: false } },
  render: function R(args) {
    const [c, setC] = useState(!!args.checked);
    useEffect(() => setC(!!args.checked), [args.checked]);
    return <div style={{ maxWidth: 460 }}><Checkbox {...args} error={args.error || undefined} checked={c} onChange={setC} /></div>;
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithError: Story = { args: { checked: false, error: 'Accept the terms to continue.', label: 'I accept the terms', hint: '' } };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'All categories', hint: 'Some are picked' } };
