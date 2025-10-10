import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button/Button';
import '@testing-library/jest-dom';

describe('Button Component', () => {
  // Test 1: Renderizado correcto con diferentes variantes
  describe('Rendering with different variants', () => {
    it('renders with primary variant', () => {
      render(<Button variant="primary">Primary Button</Button>);
      const button = screen.getByRole('button', { name: /primary button/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass('bg-blue-500');
    });

    it('renders with secondary variant', () => {
      render(<Button variant="secondary">Secondary Button</Button>);
      const button = screen.getByRole('button', { name: /secondary button/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass('bg-green-500');
    });

    it('renders with danger variant', () => {
      render(<Button variant="danger">Danger Button</Button>);
      const button = screen.getByRole('button', { name: /danger button/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass('bg-red-600');
    });
  });

  // Test 2: Interacciones
  describe('Interactions', () => {
    it('calls onClick handler when clicked', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      
      const button = screen.getByRole('button', { name: /click me/i });
      fireEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} disabled>Disabled Button</Button>);
      
      const button = screen.getByRole('button', { name: /disabled button/i });
      fireEvent.click(button);
      
      expect(handleClick).not.toHaveBeenCalled();
      expect(button).toBeDisabled();
    });

    it('shows loading state and disables interaction', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} loading>Loading Button</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(screen.getByText(/loading/i)).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // Test 3: Props
  describe('Props handling', () => {
    it('renders with full width when full prop is true', () => {
      render(<Button full>Full Width Button</Button>);
      const button = screen.getByRole('button', { name: /full width button/i });
      expect(button).toHaveClass('w-full');
    });

    it('renders with outline style when outline prop is true', () => {
      render(<Button outline>Outline Button</Button>);
      const button = screen.getByRole('button', { name: /outline button/i });
      expect(button).toHaveClass('border');
      expect(button).toHaveClass('bg-transparent');
    });

    it('renders with left and right icons', () => {
      const LeftIcon = <span data-testid="left-icon">←</span>;
      const RightIcon = <span data-testid="right-icon">→</span>;
      
      render(
        <Button leftIcon={LeftIcon} rightIcon={RightIcon}>
          Button with Icons
        </Button>
      );
      
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
      expect(screen.getByText('Button with Icons')).toBeInTheDocument();
    });

    it('hides icons when loading', () => {
      const LeftIcon = <span data-testid="left-icon">←</span>;
      const RightIcon = <span data-testid="right-icon">→</span>;
      
      render(
        <Button leftIcon={LeftIcon} rightIcon={RightIcon} loading>
          Loading Button
        </Button>
      );
      
      expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('right-icon')).not.toBeInTheDocument();
      expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('renders custom loading message', () => {
      render(<Button loading loadingMessage="Please wait...">Button</Button>);
      expect(screen.getByText('Please wait...')).toBeInTheDocument();
    });

    it('applies different sizes correctly', () => {
      const { rerender } = render(<Button size="sm">Small Button</Button>);
      let button = screen.getByRole('button');
      expect(button).toHaveClass('text-sm');

      rerender(<Button size="lg">Large Button</Button>);
      button = screen.getByRole('button');
      expect(button).toHaveClass('text-lg');
    });

    it('applies custom className', () => {
      render(<Button className="custom-class">Custom Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });
});