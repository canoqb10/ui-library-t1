import { render, screen, fireEvent } from '@testing-library/react';
import { Modal, ModalContent, ModalFooter } from '../Modal/Modal';
import '@testing-library/jest-dom';

describe('Modal Component', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  // Test 1: Renderizado correcto con diferentes variantes
  describe('Rendering with different variants', () => {
    it('renders modal when isOpen is true', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Test Modal">
          <ModalContent>Modal content</ModalContent>
        </Modal>
      );
      
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Modal content')).toBeInTheDocument();
    });

    it('does not render modal when isOpen is false', () => {
      render(
        <Modal isOpen={false} onClose={mockOnClose} header="Hidden Modal">
          <ModalContent>Hidden content</ModalContent>
        </Modal>
      );
      
      expect(screen.queryByText('Hidden Modal')).not.toBeInTheDocument();
      expect(screen.queryByText('Hidden content')).not.toBeInTheDocument();
    });

    it('renders modal with different sizes', () => {
      const { container, rerender } = render(
        <Modal isOpen={true} onClose={mockOnClose} size="sm" header="Small Modal">
          <ModalContent>Small modal content</ModalContent>
        </Modal>
      );
      
      let modalElement = container.querySelector('.max-w-sm');
      expect(modalElement).toBeInTheDocument();

      rerender(
        <Modal isOpen={true} onClose={mockOnClose} size="lg" header="Large Modal">
          <ModalContent>Large modal content</ModalContent>
        </Modal>
      );
      
      modalElement = container.querySelector('.max-w-lg');
      expect(modalElement).toBeInTheDocument();
    });
  });

  // Test 2: Interacciones
  describe('Interactions', () => {
    it('calls onClose when close button is clicked', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Closable Modal">
          <ModalContent>Content</ModalContent>
        </Modal>
      );
      
      const closeButton = screen.getByRole('button');
      fireEvent.click(closeButton);
      
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it('renders modal with separator in header', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Modal with Separator" separator>
          <ModalContent>Content with separator</ModalContent>
        </Modal>
      );
      
      const headerElement = screen.getByText('Modal with Separator').parentElement;
      expect(headerElement).toHaveClass('border-b');
    });

    it('renders complete modal with header, content and footer', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Complete Modal">
          <ModalContent>Main content area</ModalContent>
          <ModalFooter>
            <button>Cancel</button>
            <button>Save</button>
          </ModalFooter>
        </Modal>
      );
      
      expect(screen.getByText('Complete Modal')).toBeInTheDocument();
      expect(screen.getByText('Main content area')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    });
  });

  // Test 3: Props
  describe('Props handling', () => {
    it('applies custom className to modal', () => {
      const { container } = render(
        <Modal 
          isOpen={true} 
          onClose={mockOnClose} 
          header="Custom Modal" 
          className="custom-modal-class"
        >
          <ModalContent>Custom styled modal</ModalContent>
        </Modal>
      );
      
      const modalElement = container.querySelector('.custom-modal-class');
      expect(modalElement).toBeInTheDocument();
    });

    it('renders modal footer with separator', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Modal">
          <ModalContent>Content</ModalContent>
          <ModalFooter separator>
            <button>Action</button>
          </ModalFooter>
        </Modal>
      );
      
      const footerElement = screen.getByRole('button', { name: 'Action' }).parentElement;
      expect(footerElement).toHaveClass('border-t');
    });

    it('renders modal with default medium size', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={mockOnClose} header="Default Modal">
          <ModalContent>Default size content</ModalContent>
        </Modal>
      );
      
      const modalElement = container.querySelector('.max-w-md');
      expect(modalElement).toBeInTheDocument();
    });

    it('applies custom className to modal sections', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Modal">
          <ModalContent className="custom-content">Custom content</ModalContent>
          <ModalFooter className="custom-footer">Custom footer</ModalFooter>
        </Modal>
      );
      
      const contentElement = screen.getByText('Custom content');
      const footerContainer = screen.getByText('Custom footer').closest('div');
      
      expect(contentElement).toHaveClass('custom-content');
      expect(footerContainer).toHaveClass('custom-footer');
    });

    it('renders modal with backdrop overlay', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={mockOnClose} header="Modal with Backdrop">
          <ModalContent>Content</ModalContent>
        </Modal>
      );
      
      const backdrop = container.querySelector('.bg-black\\/90');
      expect(backdrop).toBeInTheDocument();
    });

    it('renders modal header with close icon', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="Modal with Close">
          <ModalContent>Content</ModalContent>
        </Modal>
      );
      
      const closeIcon = screen.getByRole('button').querySelector('svg');
      expect(closeIcon).toBeInTheDocument();
    });

    it('handles modal without separator by default', () => {
      render(
        <Modal isOpen={true} onClose={mockOnClose} header="No Separator Modal">
          <ModalContent>Content without separator</ModalContent>
          <ModalFooter>Footer without separator</ModalFooter>
        </Modal>
      );
      
      const headerElement = screen.getByText('No Separator Modal').parentElement;
      const footerElement = screen.getByText('Footer without separator').parentElement;
      
      expect(headerElement).not.toHaveClass('border-b');
      expect(footerElement).not.toHaveClass('border-t');
    });

    it('renders modal with z-index for proper layering', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={mockOnClose} header="Layered Modal">
          <ModalContent>Layered content</ModalContent>
        </Modal>
      );
      
      const modalContainer = container.querySelector('.z-50');
      expect(modalContainer).toBeInTheDocument();
    });
  });
});