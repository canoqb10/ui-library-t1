import type { Meta, StoryObj } from '@storybook/react';
 
import { Input } from './Input';
 
const meta = {
 title: "Components/Input",
 tags: ['autodocs'],
 parameters: {},
 component: Input,
 argTypes:{
    name: {
        type: 'string',
        description: 'Input name',
    },
    label: {
        type: 'string',
        description: 'Input label legend',
    },
    rounded: {
        type: 'boolean',
        description: 'Border rounded',
    },
    disabled: {
        type: 'boolean',
        description: 'Type disabled',
    },
    full: {
      type: 'boolean',
        description: 'Take all space container',
    },
    message: {
      type: 'string',
      description: 'helper or error text'
    },
    value	: {
      type: 'string',
      description: 'current value'
    },
    ref	: {
      type: 'string',
      description: 'React element ref'
    }
    
 },
} satisfies Meta<typeof Input>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
    name: "my-name",
  },
};

export const WithLabel: Story = {
  args: {
    name: "my-name",
    label: 'hello world'
  },
};

export const Full: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    full: true,
  },
};

export const email: Story = {
  args: {
    name: "my-name",
    label: 'email',
    type: 'email',
    placeholder: 'valid@email'
  },
};

export const Password: Story = {
  args: {
    name: "my-name",
    label: 'email',
    type: 'password',
  },
};

export const Rounded: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: true,
  },
};

export const Disabled: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: true,
  },
};

export const WithMessage: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: false,
    message: 'help message'
  },
};

export const Error: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: true,
  },
};

export const ErrorWithMessage: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: true,
    message: 'Field is required'
  },
};

export const Succes: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: false,
    success: true
  },
};

export const Email: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: false,
    success: false,
    type: 'email',
    value: 'myemail@valid.com'
  },
};

export const InvalidEmail: Story = {
  args: {
    name: "my-name",
    label: 'hello world',
    rounded: false,
    disabled: false,
    error: true,
    success: false,
    placeholder: '@com.email@c.om',
    type: 'email',
    value: 'com@myemail@valid',
    message: 'invalid email'
  },
};
