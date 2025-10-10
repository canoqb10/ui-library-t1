import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardContent, CardFooter, CardImage } from '../Card/Card';
import '@testing-library/jest-dom';

describe('Card Component', () => {
  // Test 1: Renderizado correcto con diferentes variantes
  describe('Rendering with different variants', () => {
    it('renders basic card with content', () => {
      render(
        <Card>
          <CardContent>This is card content</CardContent>
        </Card>
      );
      
      expect(screen.getByText('This is card content')).toBeInTheDocument();
    });

    it('renders card with header', () => {
      render(
        <Card>
          <CardHeader>Card Title</CardHeader>
          <CardContent>Card content</CardContent>
        </Card>
      );
      
      expect(screen.getByText('Card Title')).toBeInTheDocument();
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('renders card with footer', () => {
      render(
        <Card>
          <CardContent>Card content</CardContent>
          <CardFooter>Footer content</CardFooter>
        </Card>
      );
      
      expect(screen.getByText('Card content')).toBeInTheDocument();
      expect(screen.getByText('Footer content')).toBeInTheDocument();
    });
  });

  // Test 2: Interacciones con props de separador
  describe('Separator interactions', () => {
    it('renders header with separator', () => {
      render(
        <Card>
          <CardHeader separator>Header with separator</CardHeader>
          <CardContent>Content</CardContent>
        </Card>
      );
      
      const separator = screen.getByRole('separator');
      expect(separator).toBeInTheDocument();
      expect(screen.getByText('Header with separator')).toBeInTheDocument();
    });

    it('renders footer with separator', () => {
      render(
        <Card>
          <CardContent>Content</CardContent>
          <CardFooter separator>Footer with separator</CardFooter>
        </Card>
      );
      
      const separator = screen.getByRole('separator');
      expect(separator).toBeInTheDocument();
      expect(screen.getByText('Footer with separator')).toBeInTheDocument();
    });

    it('does not render separator when prop is false', () => {
      render(
        <Card>
          <CardHeader separator={false}>Header without separator</CardHeader>
          <CardContent>Content</CardContent>
        </Card>
      );
      
      expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    });
  });

  // Test 3: Props
  describe('Props handling', () => {
    it('applies border styles correctly', () => {
      const { container } = render(
        <Card border borderType="solid">
          <CardContent>Bordered card</CardContent>
        </Card>
      );
      
      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass('!border-2');
      expect(cardElement).toHaveClass('!border-solid');
    });

    it('applies rounded styles when rounded prop is true', () => {
      const { container } = render(
        <Card rounded>
          <CardContent>Rounded card</CardContent>
        </Card>
      );
      
      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass('rounded-2xl');
    });

    it('applies different border types', () => {
      const { container, rerender } = render(
        <Card border borderType="dotted">
          <CardContent>Dotted border</CardContent>
        </Card>
      );
      
      let cardElement = container.firstChild;
      expect(cardElement).toHaveClass('!border-dotted');

      rerender(
        <Card border borderType="dashed">
          <CardContent>Dashed border</CardContent>
        </Card>
      );
      
      cardElement = container.firstChild;
      expect(cardElement).toHaveClass('!border-dashed');
    });

    it('renders card with image and adjusts padding', () => {
      const { container } = render(
        <Card>
          <CardImage src="/test-image.jpg" alt="Test image" />
        </Card>
      );
      
      const cardElement = container.firstChild;
      const image = screen.getByRole('img');
      
      expect(cardElement).toHaveClass('!p-0');
      expect(image).toHaveAttribute('src', '/test-image.jpg');
      expect(image).toHaveAttribute('alt', 'Test image');
    });

    it('applies custom className', () => {
      const { container } = render(
        <Card className="custom-card-class">
          <CardContent>Custom styled card</CardContent>
        </Card>
      );
      
      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass('custom-card-class');
    });

    it('renders complete card with all sections', () => {
      render(
        <Card border rounded>
          <CardHeader separator>Complete Card</CardHeader>
          <CardContent>This card has all sections</CardContent>
          <CardFooter separator>
            <button>Action</button>
          </CardFooter>
        </Card>
      );
      
      expect(screen.getByText('Complete Card')).toBeInTheDocument();
      expect(screen.getByText('This card has all sections')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
      expect(screen.getAllByRole('separator')).toHaveLength(2);
    });

    it('applies custom className to card sections', () => {
      const { container } = render(
        <Card>
          <CardHeader className="custom-header">Header</CardHeader>
          <CardContent className="custom-content">Content</CardContent>
          <CardFooter className="custom-footer">Footer</CardFooter>
        </Card>
      );
      
      const header = screen.getByText('Header').parentElement;
      const content = screen.getByText('Content');
      const footer = container.querySelector('.custom-footer');
      
      expect(header).toHaveClass('custom-header');
      expect(content).toHaveClass('custom-content');
      expect(footer).toHaveClass('custom-footer');
    });
  });
});