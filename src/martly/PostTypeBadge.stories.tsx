import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { POST_TYPE_ORDER, POST_TYPES } from '@/lib/catalog';
import { showcase } from '@/stories/argTypes';
import { PostTypeBadge } from './PostTypeBadge';

const kinds = [undefined, ...new Set(Object.values(POST_TYPES).flatMap(p => Object.keys(p.kinds)))];
const meta = {
  title: 'Martly/PostTypeBadge',
  component: PostTypeBadge,
  args: { type: 'event', kind: 'workshop', otherLabel: 'Tip' },
  argTypes: {
    type: { control: 'select', options: POST_TYPE_ORDER },
    kind: { control: 'select', options: kinds, description: 'Must belong to the type; otherwise the type name shows' },
    otherLabel: { control: 'text', description: 'Used when type is other', if: { arg: 'type', eq: 'other' } },
  },
  parameters: { docs: { description: { component: 'Built from **Badge + Icon**. What a post is, with Martly\'s colour per type.' } } },
} satisfies Meta<typeof PostTypeBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const EveryType: Story = {
  parameters: showcase,
  render: () => (
    <Group gap={6}>
      <PostTypeBadge type="event" kind="workshop" /><PostTypeBadge type="opening" /><PostTypeBadge type="update" kind="notice" /><PostTypeBadge type="offer" kind="bxgy" />
      <PostTypeBadge type="offer" kind="group" /><PostTypeBadge type="engage" kind="poll" /><PostTypeBadge type="product" kind="back" /><PostTypeBadge type="other" otherLabel="Tip" />
    </Group>
  ),
};
