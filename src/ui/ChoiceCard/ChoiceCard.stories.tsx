import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useEffect, useState } from 'react';
import { radiusArg } from '@/stories/argTypes';
import { ChoiceCardGroup } from './ChoiceCard';

const meta = {
  title: 'UI/ChoiceCard',
  component: ChoiceCardGroup,
  args: {
    label: 'How do you want it?', mode: 'single', value: 'delivery', onChange: () => {}, minWidth: 160, withIndicator: false, radius: 'md',
    options: [{ value: 'delivery', title: 'Delivery', hint: 'To your saved address', icon: 'truck' }, { value: 'pickup', title: 'Pick up', hint: 'Ready in 20 minutes', icon: 'store' }, { value: 'dinein', title: 'Dine in', hint: 'Not available now', icon: 'utensils', disabled: true }],
  },
  argTypes: { mode: { control: 'inline-radio', options: ['single', 'multi'] }, radius: radiusArg, minWidth: { control: { type: 'range', min: 100, max: 320, step: 10 } }, options: { control: 'object' }, value: { control: false }, onChange: { control: false } },
  render: function R(args) {
    const multi = args.mode === 'multi';
    const [v, setV] = useState<string | string[]>(multi ? ['delivery'] : 'delivery');
    useEffect(() => setV(multi ? ['delivery'] : 'delivery'), [multi]);
    return (
      <Stack maw={640}>
        <ChoiceCardGroup {...args} value={v} onChange={setV} />
        <Text size="sm" c="dimmed">Chosen: {Array.isArray(v) ? v.join(', ') || 'none' : v}</Text>
      </Stack>
    );
  },
} satisfies Meta<typeof ChoiceCardGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const PickSeveral: Story = { args: { mode: 'multi', withIndicator: true } };
