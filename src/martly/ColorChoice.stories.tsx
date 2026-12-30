import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { ColorChoice } from './ColorChoice';

const meta = {
  title: 'Martly/ColorChoice',
  component: ColorChoice,
  args: {
    label: 'Colour', value: 'navy', onChange: () => {},
    colors: [{ value: 'navy', name: 'Navy', hex: '#1f2a44' }, { value: 'sand', name: 'Sand', hex: '#d8c3a5' }, { value: 'white', name: 'White', hex: '#ffffff' }, { value: 'olive', name: 'Olive', hex: '#6b7041', soldOut: true }],
  },
  argTypes: { value: { control: 'select', options: [null, 'navy', 'sand', 'white', 'olive'] }, colors: { control: 'object' }, onChange: { control: false } },
  parameters: { docs: { description: { component: 'Built from Mantine **ColorSwatch** + **Icon**. Each swatch says its name; sold-out ones can\'t be picked.' } } },
  render: function R(args) {
    const [v, setV] = useState(args.value);
    useEffect(() => setV(args.value), [args.value]);
    return <ColorChoice {...args} value={v} onChange={setV} />;
  },
} satisfies Meta<typeof ColorChoice>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const NothingPicked: Story = { args: { value: null } };
