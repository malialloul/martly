import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { radiusArg, sizeArg } from '@/stories/argTypes';
import { NumberStepper } from './NumberStepper';

const meta = {
  title: 'UI/NumberStepper',
  component: NumberStepper,
  args: { value: 1, onChange: () => {}, min: 0, max: 10, step: 1, size: 'md', radius: 'md', itemLabel: 'Cheese manakish', removeAtMin: true, disabled: false },
  argTypes: { size: sizeArg, radius: radiusArg, onChange: { control: false } },
  render: function R(args) {
    const [q, setQ] = useState(args.value);
    useEffect(() => setQ(args.value), [args.value]);
    return <NumberStepper {...args} value={q} onChange={setQ} />;
  },
} satisfies Meta<typeof NumberStepper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const NoBin: Story = { args: { removeAtMin: false, min: 1, itemLabel: 'guests' } };
