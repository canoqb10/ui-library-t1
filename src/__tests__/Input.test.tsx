import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../Input/Input';
import '@testing-library/jest-dom';

describe('Input Component', () => {
  // Test 1: Renderizado correcto con diferentes variantes
  describe('Rendering with different types', () => {
    it('renders text input by default', () => {
      render(<Input name="test-input" placeholder="Enter text" />);
      const input = screen.getByPlaceholderText('Enter text');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    it('renders email input when type is email', () => {
      render(<Input name="email-input" type="email" placeholder="Enter email" />);
      const input = screen.getByPlaceholderText('Enter email');
      expect(input).toHaveAttribute('type', 'email');
    });

    it('renders password input when type is password', () => {
      render(<Input name="password-input" type="password" placeholder="Enter password" />);
      const input = screen.getByPlaceholderText('Enter password');
      expect(input).toHaveAttribute('type', 'password');
    });
  });

  // Test 2: Interacciones
  describe('Interactions', () => {
    it('calls onFocus handler when focused', async () => {
      const user = userEvent.setup();
      render(<Input name="focus-input" placeholder="Focus me" />);
      
      const input = screen.getByPlaceholderText('Focus me');
      await user.click(input);
      
      expect(input).toHaveFocus();
    });

    it('allows typing in the input', async () => {
      const user = userEvent.setup();
      render(<Input name="type-input" placeholder="Type here" />);
      
      const input = screen.getByPlaceholderText('Type here');
      await user.type(input, 'Hello World');
      
      expect(input).toHaveValue('Hello World');
    });

    it('does not allow interaction when disabled', async () => {
      const user = userEvent.setup();
      render(<Input name="disabled-input" disabled placeholder="Disabled input" />);
      
      const input = screen.getByPlaceholderText('Disabled input');
      expect(input).toBeDisabled();
      
      await user.click(input);
      expect(input).not.toHaveFocus();
    });
  });

  // Test 3: Props
  describe('Props handling', () => {
    it('displays label when provided', () => {
      render(<Input name="labeled-input" label="Input Label" />);
      expect(screen.getByText('Input Label')).toBeInTheDocument();
      expect(screen.getByLabelText('Input Label')).toBeInTheDocument();
    });

    it('applies full width class when full prop is true', () => {
      const { container } = render(<Input name="full-input" full />);
      const inputContainer = container.querySelector('div');
      expect(inputContainer).toHaveClass('w-full');
    });

    it('applies rounded styles when rounded prop is true', () => {
      render(<Input name="rounded-input" rounded />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('rounded-lg');
    });

    it('shows error state with red border', () => {
      render(<Input name="error-input" error />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-red-500');
    });

    it('shows success state with green border', () => {
      render(<Input name="success-input" success />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-green-500');
    });

    it('displays message when provided', () => {
      render(<Input name="message-input" message="This is a message" />);
      expect(screen.getByText('This is a message')).toBeInTheDocument();
    });

    it('validates email format and shows check icon for valid email', () => {
      render(<Input name="email-input" type="email" value="test@example.com" />);
      const checkIcon = screen.getByRole('textbox').parentElement?.querySelector('svg');
      expect(checkIcon).toBeInTheDocument();
    });

    it('shows disabled state with proper styling', () => {
      render(<Input name="disabled-input" disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
      expect(input).toHaveClass('!border-gray-600');
      expect(input).toHaveClass('opacity-75');
      expect(input).toHaveClass('cursor-not-allowed');
    });

    it('applies custom className', () => {
      render(<Input name="custom-input" className="custom-input-class" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-input-class');
    });

    it('shows error message with red color when error prop is true', () => {
      render(
        <Input 
          name="error-message-input" 
          error 
          message="This field is required" 
        />
      );
      const message = screen.getByText('This field is required');
      expect(message).toHaveClass('text-red-500');
    });

    it('renders with controlled value', () => {
      const { rerender } = render(
        <Input name="controlled-input" value="initial value" />
      );
      
      let input = screen.getByRole('textbox');
      expect(input).toHaveValue('initial value');

      rerender(<Input name="controlled-input" value="updated value" />);
      input = screen.getByRole('textbox');
      expect(input).toHaveValue('updated value');
    });
  });
});