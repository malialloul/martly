import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { SortMenu } from './Filters';

const SORTS = [{ value: 'rec', label: 'Best match' }, { value: 'top', label: 'Top rated' }, { value: 'new', label: 'Newest' }, { value: 'near', label: 'Nearest' }];
const meta = {
  title: 'Martly/SortMenu',
  component: SortMenu,
  args: { options: SORTS, value: 'rec', onChange: () => {} },
  argTypes: { value: { control: 'select', options: SORTS.map(s => s.value) }, options: { control: 'object' }, onChange: { control: false } },
  parameters: { docs: { description: { component: 'A **Chip** that opens a single-choice **Menu**.' } } },
  render: function R(args) {
    const [v, setV] = useState(args.value);
    useEffect(() => setV(args.value), [args.value]);
    return <SortMenu {...args} value={v} onChange={setV} />;
  },
} satisfies Meta<typeof SortMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
