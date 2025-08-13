import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button-component';
import { expect } from 'storybook/test';

const meta: Meta<Button> = {
  component: Button,
  title: 'Button',
};
export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {
  args: {},
};

export const Heading: Story = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/button-component/gi)).toBeTruthy();
  },
};
