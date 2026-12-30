import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { radiusArg, sizeArg } from '@/stories/argTypes';
import { Textarea } from './Textarea';

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  args: { label: 'Note for the shop', hint: 'Allergies, delivery details…', placeholder: 'e.g. No onions please', error: '', required: false, disabled: false, readOnly: false, maxLength: 200, showCount: true, autosize: true, minRows: 3, maxRows: 8, size: 'md', radius: 'md', variant: 'default' },
  argTypes: { size: sizeArg, radius: radiusArg, variant: { control: 'inline-radio', options: ['default', 'filled', 'unstyled'] }, error: { control: 'text' }, value: { control: false }, defaultValue: { control: false }, onChange: { control: false } },
  render: function R(args) { const [v, setV] = useState(''); return <div style={{ maxWidth: 460 }}><Textarea {...args} error={args.error || undefined} value={v} onChange={setV} /></div>; },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithError: Story = { args: { required: true, error: 'Write a short note.' } };
