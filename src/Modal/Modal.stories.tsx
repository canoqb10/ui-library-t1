import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal, ModalFooter, ModalContent, type ModalProps } from './Modal';
import { Button } from '../Button/Button';
 
const meta = {
 title: "Components/Modal",
 tags: ['autodocs'],
 parameters: {},
 component: Modal,
 argTypes:{
    children: {
        description: 'Modal content',
    },
    isOpen: {
        type: 'boolean',
        description: 'Modal opened',
    },
    onClose: {
        type: 'function',
        description: 'Action executed after modal is closed',
    },
    size: {
        type: 'string',
        control: {
            type: 'radio',
            options: ['sm', 'md', 'lg']
        },
    },
    separator: {
        type:'boolean',
        description: 'Header separation',
    }
 },
} satisfies Meta<typeof Modal>;
 
export default meta;
type Story = StoryObj<typeof meta>;

const textModal ='Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry`s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum';


export const Default: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed')
  },
  render: (args) => {
        const TemplateDefault = (props: ModalProps) =>{
        const [open, setOpen] = useState(false);
            return (
                <>
                <Button variant="primary" onClick={()=>setOpen(true)}>Display a modal</Button>
                <Modal
                    {...props}  
                    isOpen={open}
                    onClose={()=>setOpen(false)}
                    header={<div>Modal header</div>}
                    separator
                >
                    <ModalContent>{textModal}</ModalContent>
                    <ModalFooter separator>
                        <Button>Cancel</Button>
                        <Button variant="primary">Action</Button>
                    </ModalFooter>
                </Modal>
                </>
            )
        }
        return <TemplateDefault {...args} />;
  }
};
export const WithHeader: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed')
  },
  render: (args) =>{
      return (
          <Modal {...args} header={<div>Hola mundo</div>}>
              <ModalContent>{textModal}</ModalContent>
          </Modal>
      )
    }
};

export const WithHeaderSeparator: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed'),
  },
  render: (args) =>{
      return (
          <Modal {...args} header={<div>Hola mundo</div>} separator>
              <ModalContent>{textModal}</ModalContent>
          </Modal>
      )
    }
};

export const WithFooter: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed')
  },
  render: (args) =>{
      return (
          <Modal {...args}>
              <ModalContent>{textModal}</ModalContent>
              <ModalFooter>
                    <div>My footer modal</div>
              </ModalFooter>
          </Modal>
      )
    }
};

export const FooterButtons: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed')
  },
  render: (args) =>{
      return (
          <Modal {...args}>
              <ModalContent>{textModal}</ModalContent>
              <ModalFooter>
                    <Button>Cancel</Button>
                    <Button variant="primary">Action</Button>
              </ModalFooter>
          </Modal>
      )
    }
};

export const FooterSeparator: Story = {
  args: {
    children: textModal,
    isOpen: true,
    onClose: ()=>alert('closed')
  },
  render: (args) =>{
      return (
          <Modal {...args}>
              <ModalContent>{textModal}</ModalContent>
              <ModalFooter separator>
                    <Button>Cancel</Button>
                    <Button variant="primary">Action</Button>
              </ModalFooter>
          </Modal>
      )
    }
};
