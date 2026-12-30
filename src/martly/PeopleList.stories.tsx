import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Card } from '@/ui';
import { PEOPLE } from './data';
import { PeopleList } from './PeopleList';

const meta = {
  title: 'Martly/PeopleList',
  component: PeopleList,
  args: { reserved: PEOPLE.slice(0, 8), interested: PEOPLE.slice(8), reservations: true, onPerson: fn() },
  argTypes: { reserved: { control: 'object' }, interested: { control: 'object' } },
  parameters: { docs: { description: { component: 'Built from **Chip + Avatar + IconButton + EmptyState**. Who reserved and who tapped Interested.' } } },
  render: args => <div style={{ maxWidth: 480 }}><Card><PeopleList {...args} /></Card></div>,
} satisfies Meta<typeof PeopleList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const InterestedOnly: Story = { args: { reservations: false } };
export const NobodyYet: Story = { args: { reserved: [], interested: [] } };
