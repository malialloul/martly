import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { placements, showcase } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'UI/Tooltip',
  component: Tooltip,
  args: { label: 'Saved posts', position: 'top', withArrow: true, openDelay: 300, multiline: false, width: undefined, disabled: false, children: <span /> },
  argTypes: { position: { control: 'select', options: placements }, children: { control: false }, width: { control: 'number' } },
  render: args => <div style={{ padding: 120, display: 'flex', justifyContent: 'center' }}><Tooltip {...args}><Button variant="default" leftIcon="bookmark">Hover or focus me</Button></Tooltip></div>,
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Multiline: Story = { args: { label: 'A longer hint that wraps on two lines when it needs to.', multiline: true, width: 200 } };
export const AllSides: Story = {
  parameters: showcase,
  render: () => (
    <Group p={80} gap="lg" justify="center">
      {(['top', 'bottom', 'left', 'right'] as const).map(p => <Tooltip key={p} label={`Tooltip on ${p}`} position={p}><Button variant="default">{p}</Button></Tooltip>)}
      <Tooltip label="More info about this setting" ><IconButton icon="info" label="More info" withTooltip={false} /></Tooltip>
    </Group>
  ),
};
