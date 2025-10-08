// Replace your-framework with the framework you are using, e.g. react-vite, nextjs, nextjs-vite, etc.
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
    full:{
        type: 'boolean',
        description: "The button take width 100%",
    },
    rounded: {
        type: 'string',
        control: 'select',
        options: ['basic', 'sm', 'md', 'lg', 'full'],
    }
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
    variant: 'primary'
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