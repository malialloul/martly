import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Text } from '@mantine/core';
import { useEffect, useState } from 'react';
import { Button } from '@/ui';
import { EMPTY_FILTERS, FiltersSheet, type FeedFilters } from './Filters';

const meta = {
  title: 'Martly/FiltersSheet',
  component: FiltersSheet,
  args: { opened: false, onClose: () => {}, value: EMPTY_FILTERS, onChange: () => {}, resultCount: 12, area: 'Saksakiyeh' },
  argTypes: { value: { control: 'object' }, onClose: { control: false }, onChange: { control: false } },
  parameters: { docs: { description: { component: 'Built from **Popup + Chip + SegmentedControl + Switch**.' } } },
  render: function R(args) {
    const [open, setOpen] = useState(args.opened), [f, setF] = useState<FeedFilters>(args.value);
    useEffect(() => setOpen(args.opened), [args.opened]);
    useEffect(() => setF(args.value), [args.value]);
    return (
      <Stack align="flex-start">
        <Button onClick={() => setOpen(true)}>Open filters</Button>
        <FiltersSheet {...args} opened={open} onClose={() => setOpen(false)} value={f} onChange={setF} />
        <Text size="sm" c="dimmed">Filters: {JSON.stringify(f)}</Text>
      </Stack>
    );
  },
} satisfies Meta<typeof FiltersSheet>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const EventsPicked: Story = { args: { value: { ...EMPTY_FILTERS, type: 'event', status: 'open' } } };
