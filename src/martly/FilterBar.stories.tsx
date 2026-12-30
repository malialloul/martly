import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { fn } from 'storybook/test';
import { FilterBar } from './Filters';

const SORTS = [{ value: 'rec', label: 'Best match' }, { value: 'top', label: 'Top rated' }, { value: 'new', label: 'Newest' }, { value: 'near', label: 'Nearest' }];
const meta = {
  title: 'Martly/FilterBar',
  component: FilterBar,
  args: {
    activeCount: 0, sticky: false, onOpenFilters: fn(), onClearAll: fn(),
    sort: { options: SORTS, value: 'rec', onChange: () => {} },
    quick: [{ key: 'open', label: 'Open now', icon: 'clock', active: false, onToggle: () => {} }, { key: 'del', label: 'Delivers to Saksakiyeh', icon: 'truck', active: false, onToggle: () => {} }],
  },
  argTypes: {
    activeCount: { control: { type: 'number', min: 0, max: 9 }, description: 'Filters picked in the sheet; shows on the Filters chip' },
    sort: { control: 'object' }, quick: { control: 'object', description: 'Quick filter chips; set active to true to turn one on' },
  },
  parameters: { docs: { description: { component: 'Built from **Chip + Menu**: Filters · Sort · quick filters · Clear all (shows once something is on).' } } },
  render: function R(args) {
    const [sort, setSort] = useState(args.sort.value), [quick, setQuick] = useState(args.quick ?? []);
    useEffect(() => setSort(args.sort.value), [args.sort.value]);
    useEffect(() => setQuick(args.quick ?? []), [args.quick]);
    return (
      <FilterBar {...args} sort={{ ...args.sort, value: sort, onChange: setSort }}
        quick={quick.map(q => ({ ...q, onToggle: () => setQuick(l => l.map(x => x.key === q.key ? { ...x, active: !x.active } : x)) }))}
        onClearAll={() => { setQuick(l => l.map(x => ({ ...x, active: false }))); args.onClearAll?.(); }} />
    );
  },
} satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithFiltersOn: Story = { args: { activeCount: 2 } };
