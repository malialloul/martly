import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group, Stack, Text } from '@mantine/core';
import { placements } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { Chip } from '../Chip/Chip';
import { Popover } from './Popover';

const meta = {
  title: 'UI/Popover',
  component: Popover,
  args: { target: <Button variant="default" leftIcon="share">Share</Button>, children: null, position: 'bottom', trigger: 'click', withArrow: true, width: 260, offset: 8, shadow: 'md' },
  argTypes: { position: { control: 'select', options: placements }, trigger: { control: 'inline-radio', options: ['click', 'hover'] }, shadow: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, target: { control: false } },
  render: args => (
    <div style={{ padding: 120, display: 'flex', justifyContent: 'center' }}>
      <Popover {...args}>
        <Stack gap="xs"><Text fw={700}>Share this offer</Text><Group gap={8}><Chip icon="wa">WhatsApp</Chip><Chip icon="link">Copy link</Chip></Group></Stack>
      </Popover>
    </div>
  ),
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const HoverTrigger: Story = { args: { trigger: 'hover', position: 'top' } };
