import type { Meta, StoryObj } from '@storybook/react';
 
import { Button } from './Button';
 
const meta = {
 title: "Components/Button",
 tags: ['autodocs'],
 parameters: {},
 component: Button,
 argTypes:{
    children: {
        description: 'Generic button',
    },
    variant: {
        type: 'string',
        options: ['default', 'primary', 'secondary', 'danger'],
        control: 'select',
        description: "Buttons variants",
    },
    size: {
        type: 'string',
        options: ['default', 'sm', 'md', 'lg'],
        control: 'select',
        description: "Buttons sizes",
    },
    outline: {
        type: 'boolean',
        description: "Buttons outline",
    },
    disabled: {
        type: 'boolean',
        description: "Button disabled",
    },
    full:{
        type: 'boolean',
        description: "The button take width 100%",
    },
    rounded: {
        type: 'string',
        control: 'select',
        options: ['basic', 'sm', 'md', 'lg', 'full'],
    },
    loading: {
        type: 'boolean',
        description: "The button take width 100%",
    },
    loadingMessage: {
      type: 'string',
      description: "Alternative loading message",
    },
 },
} satisfies Meta<typeof Button>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    size: 'md',
    rounded: 'basic',
    variant: 'default'
  },
};

export const Primary: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    rounded: 'basic',
    size: 'md',
    variant: 'primary',
    disabled: false,
    loading: false,
  },
};

export const Secondary: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    rounded: 'basic',
    size: 'md',
    variant: 'secondary'
  },
};

export const Danger: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    rounded: 'basic',
    size: 'md',
    variant: 'secondary'
  },
};

export const Outline: Story = {
  args: {
    children: "Button",
    full: false,
    outline: true,
    rounded: 'basic',
    size: 'md',
    variant: 'primary'
  },
};

export const Rounded: Story = {
  args: {
    children: "Button",
    full: false,
    outline: true,
    rounded: 'lg',
    size: 'md',
    variant: 'primary'
  },
};

export const Disabled: Story = {
  args: {
    children: "Button",
    full: false,
    outline: true,
    rounded: 'lg',
    size: 'md',
    variant: 'primary',
    disabled: true
  },
};
export const Loading: Story = {
  args: {
    children: "Button",
    full: false,
    outline: true,
    rounded: 'lg',
    size: 'md',
    variant: 'primary',
    disabled: false,
    loading: true,
  },
};

export const LeftIcon: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    rounded: 'lg',
    size: 'md',
    variant: 'primary',
    disabled: false,
    loading: false,
    leftIcon: <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-a-b-2"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M16 21h3c.81 0 1.48 -.67 1.48 -1.48l.02 -.02c0 -.82 -.69 -1.5 -1.5 -1.5h-3v3z" /><path d="M16 15h2.5c.84 -.01 1.5 .66 1.5 1.5s-.66 1.5 -1.5 1.5h-2.5v-3z" /><path d="M4 9v-4c0 -1.036 .895 -2 2 -2s2 .964 2 2v4" /><path d="M2.99 11.98a9 9 0 0 0 9 9m9 -9a9 9 0 0 0 -9 -9" /><path d="M8 7h-4" /></svg>
  },
};

export const RitghIcon: Story = {
  args: {
    children: "Button",
    full: false,
    outline: false,
    rounded: 'lg',
    size: 'md',
    variant: 'primary',
    disabled: false,
    loading: false,
    rightIcon: <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-a-b-2"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M16 21h3c.81 0 1.48 -.67 1.48 -1.48l.02 -.02c0 -.82 -.69 -1.5 -1.5 -1.5h-3v3z" /><path d="M16 15h2.5c.84 -.01 1.5 .66 1.5 1.5s-.66 1.5 -1.5 1.5h-2.5v-3z" /><path d="M4 9v-4c0 -1.036 .895 -2 2 -2s2 .964 2 2v4" /><path d="M2.99 11.98a9 9 0 0 0 9 9m9 -9a9 9 0 0 0 -9 -9" /><path d="M8 7h-4" /></svg>
  },
};