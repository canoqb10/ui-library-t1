import type { Meta, StoryObj } from '@storybook/react';
 
import { Card, CardHeader, CardFooter, CardContent, CardImage } from './Card';
 
const meta = {
 title: "Components/Card",
 tags: ['autodocs'],
 parameters: {},
 component: Card,
 argTypes:{
    children: {
        description: 'Card content',
    },
    rounded: {
        type: 'boolean',
        description: 'border rounded',
    },
    border: {
        type: 'boolean',
        description: 'border solid',
    },
    borderType:{
        type: 'string',
         control: { type: 'radio' },
        options: ['dotted', 'dashed'],
        description: 'border style'
    }
    
 },
} satisfies Meta<typeof Card>;
 
export default meta;
type Story = StoryObj<typeof meta>;

const cardContent ='Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry`s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum';

export const Default: Story = {
  args: {
    children: cardContent,
  },
};

export const Rounded: Story = {
  args: {
    children: cardContent,
    rounded: true,
  },
};

export const BorderSolid: Story = {
  args: {
    children: cardContent,
    rounded: false,
    border: true,
    borderType: 'solid',
  },
};

export const BorderDotted: Story = {
  args: {
    children: cardContent,
    rounded: true,
    border: true,
    borderType: 'dotted',
  },
};

export const BorderDashed: Story = {
  args: {
    children: cardContent,
    rounded: false,
    border: true,
    borderType: 'dashed',
  },
};


// ------ header -----
export const Header: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardHeader {...args} >My header</CardHeader>
            <CardContent>{cardContent}</CardContent>
        </Card>
    )
  }
};

export const WithSeparator: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardHeader separator {...args} >My header</CardHeader>
            <CardContent>{cardContent}</CardContent>
        </Card>
    )
  }
};

// ------ header -----

// ------ footer -----

export const Footer: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardContent>{cardContent}</CardContent>
            <CardFooter {...args}> My footer </CardFooter>
        </Card>
    )
  }
};

export const FooterWithSeparator: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardContent>{cardContent}</CardContent>
            <CardFooter separator {...args}> My footer </CardFooter>
        </Card>
    )
  }
};

// ------ footer -----

export const HeaderAndFooter: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardHeader separator {...args} >My header</CardHeader>
            <CardContent>{cardContent}</CardContent>
            <CardFooter separator {...args}> My footer </CardFooter>
        </Card>
    )
  }
};

export const Image: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card>
            <CardImage src="https://dexterahr.com/wp-content/uploads/2017/05/formatos-de-trabajo.jpg" {...args} />
        </Card>
    )
  }
};
export const TextAndImage: Story = {
  args: {
    children: cardContent,
  },
  render: (args) =>{
    return (
        <Card className="w-80">
            <CardHeader {...args} >Tech</CardHeader>
            <CardImage className="mb-3 mt-3" src="https://dexterahr.com/wp-content/uploads/2017/05/formatos-de-trabajo.jpg" />
            <CardContent>{cardContent}</CardContent>
            <CardFooter  {...args}> Author </CardFooter>
        </Card>
    )
  }
};
