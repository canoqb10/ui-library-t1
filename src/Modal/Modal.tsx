import { FC, ReactNode, HTMLAttributes, useEffect } from 'react';
import { cn } from '../utils';
import { useTrackingComponent, Events } from "../hooks/tracking";
 
const COMPONENT = 'Modal';

export interface ModalProps extends HTMLAttributes<HTMLDivElement>{
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  header?: ReactNode;
  separator?: boolean;
}

export interface ModalSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  separator?: boolean;
}

export interface ModalHeaderProps extends ModalSectionProps {
    onClose: () => void;
}

export const ModalHeader: FC<ModalHeaderProps> = ({ children, onClose, separator, className }) => (
    <>
        <div className={cn(
            'flex flex-row justify-between items-center w-full p-4', 
            {'border-b border-gray-500/50': separator},
            className
        )}>
            <h2 className='text-lg font-bold'>{children}</h2>
            <button onClick={onClose} className='flex justify-end' aria-label="Close modal">
                <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>
            </button>
        </div>
    </>
);

export const ModalContent: FC<ModalSectionProps> = ({ children, className }) => (
  <div className={cn('p-6 mb-4 text-gray-700', className)}>{children}</div>
);

export const ModalFooter: FC<ModalSectionProps> = ({ children, className, separator=false }) => (
    <>
        <div className={cn('p-4 flex justify-end gap-2', {'border-t border-gray-500/50': separator},className)}>
            {children}
        </div>
    </>
);

const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
} as const;

export const Modal: FC<ModalProps> = ({ isOpen, onClose, header, children, separator=false, size = "md", className }) => {
  const trackEvent = useTrackingComponent(); 
  useEffect(() => {
      trackEvent({
          name: COMPONENT,
          action: Events.USE,
          variant: size,
      });
  }, []);

  if (!isOpen) return null;
 
  const sizeClass = sizes[size];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/90 contrast-50" />
      <div
        className={cn(
          "relative bg-white rounded-lg shadow-lg z-50 w-full",
          sizeClass,
          className
        )}
      >
        <ModalHeader onClose={onClose} separator={separator}>{header}</ModalHeader>
        {children}
      </div>
    </div>
  );
};