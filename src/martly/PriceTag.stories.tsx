import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mantine/core';
import { showcase } from '@/stories/argTypes';
import { PriceTag } from './PriceTag';

const meta = {
  title: 'Martly/PriceTag',
  component: PriceTag,
  args: { usd: 6, was: 6.5, show: 'usd', rate: 89500, size: 'md' },
  argTypes: { show: { control: 'inline-radio', options: ['usd', 'lbp', 'both'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, was: { control: 'number' } },
  parameters: { docs: { description: { component: 'Built from Mantine **Text**. Dollars, pounds or both; the old price is crossed out during an offer.' } } },
} satisfies Meta<typeof PriceTag>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const NoOffer: Story = { args: { was: undefined } };
export const Examples: Story = {
  parameters: showcase,
  render: () => <Stack gap="md"><PriceTag usd={6} was={6.5} /><PriceTag usd={12} show="lbp" size="lg" /><PriceTag usd={4.5} show="both" size="sm" /></Stack>,
};
