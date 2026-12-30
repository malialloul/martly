import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { colorArg, sizeArg } from '@/stories/argTypes';
import { RadioGroup } from './Radio';

const meta = {
  title: 'UI/Radio',
  component: RadioGroup,
  args: {
    label: 'Delivery', hint: '', error: '', value: 'delivery', onChange: () => {}, orientation: 'vertical', color: 'primary', size: 'md', required: false,
    options: [{ value: 'delivery', label: 'Delivery', hint: 'To your address' }, { value: 'pickup', label: 'Pick up' }, { value: 'dine', label: 'Dine in', disabled: true }],
  },
  argTypes: { color: colorArg, size: sizeArg, orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] }, value: { control: 'select', options: [null, 'delivery', 'pickup', 'dine'] }, options: { control: 'object' }, error: { control: 'text' }, onChange: { control: false } },
  render: function R(args) {
    const [v, setV] = useState(args.value);
    useEffect(() => setV(args.value), [args.value]);
    return <div style={{ maxWidth: 460 }}><RadioGroup {...args} error={args.error || undefined} value={v} onChange={setV} /></div>;
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const WithError: Story = { args: { value: null, required: true, error: 'Pick how you want it.' } };
