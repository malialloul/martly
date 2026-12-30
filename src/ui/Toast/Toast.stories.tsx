import type { Meta, StoryObj } from '@storybook/react-vite';
import { Group } from '@mantine/core';
import { colorArg, iconArg, showcase } from '@/stories/argTypes';
import { Button } from '../Button/Button';
import { toast, type ToastOptions } from './toast';

interface Demo extends ToastOptions { withUndo?: boolean; actionLabel?: string }
/** Opens a toast with the options in Controls */
function ToastDemo({ withUndo, actionLabel, ...o }: Demo) {
  return <Button onClick={() => toast({ ...o, title: o.title || undefined, onUndo: withUndo ? () => {} : undefined, action: actionLabel ? { label: actionLabel, onClick: () => {} } : undefined })}>Show toast</Button>;
}
const meta = {
  title: 'UI/Toast',
  component: ToastDemo,
  args: { message: 'Saved', title: '', color: undefined, icon: undefined, withUndo: true, undoLabel: 'Undo', actionLabel: '', seconds: 5, withClose: false, loading: false },
  argTypes: {
    color: { ...colorArg, options: [undefined, ...colorArg.options], description: 'Empty: the dark Martly toast' },
    icon: iconArg,
    withUndo: { description: 'Adds Undo (easy actions use this instead of a confirm popup)' },
    actionLabel: { control: 'text', description: 'A second button, e.g. "Add to collection"' },
    seconds: { control: { type: 'number', min: 0, max: 20 }, description: '0 stays until closed' },
  },
  parameters: { docs: { description: { component: 'Call `toast({...})` from anywhere. Tap **Show toast** to see the options from Controls.' } } },
} satisfies Meta<typeof ToastDemo>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Examples: Story = {
  parameters: showcase,
  render: () => (
    <Group>
      <Button leftIcon="bookmark" onClick={() => toast({ message: 'Saved', onUndo: () => {}, action: { label: 'Add to collection', onClick: () => {} } })}>Save (Undo + action)</Button>
      <Button variant="default" onClick={() => toast({ message: 'Changes saved' })}>Plain</Button>
      <Button variant="light" color="success" onClick={() => toast({ title: 'Order accepted', message: 'Al-Saha Café is preparing it.', color: 'success', icon: 'check', withClose: true })}>Coloured</Button>
      <Button variant="light" color="danger" onClick={() => toast({ message: 'Couldn’t send. Check your connection.', color: 'danger', icon: 'alert', seconds: 0, withClose: true })}>Stays until closed</Button>
    </Group>
  ),
};
