import { type FC, HTMLAttributes, ReactNode, Children, isValidElement, useEffect } from "react";
import { cn } from '../utils';
import { Events, useTrackingComponent } from "../hooks/tracking";


export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    border?: boolean,
    borderType?: 'solid' | 'dotted' | 'dashed'| 'default'; 
    rounded?: boolean;
    children?: ReactNode;
} 

export interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
  separator?: boolean;
}

export interface CardImageProps {
  src: string;
  alt?: string;
  className?: string;
  position?: "top" | "bottom";
}

const bordersType = {
    solid: '!border-solid',
    dotted: '!border-dotted', 
    dashed: '!border-dashed',
    default: '',
} as const;

type BorderVariant = 'solid' | 'dotted' | 'dashed' | 'default' | undefined;

export const CardHeader: FC<CardSectionProps> = ({ children, className, separator }) => (
  <div className={cn("mb-2 font-bold text-lg", className)}>
    <h2>{children}</h2>
    { separator ? <hr className="mt-3 mb-3" /> : null}
</div>
);

export const CardContent: FC<CardSectionProps> = ({ children, className }) => (
  <div className={cn("text-gray-700 ", className)}>{children}</div>
);

export const CardFooter: FC<CardSectionProps> = ({ children, separator, className }) => (
  <div className={cn("mt-4 justify-end space-x-2 text-right", className)}>
    { separator ? <hr className="mt-3 mb-3" /> : null}
    {children}
 </div>
);

export const CardImage = ({ src, alt = "", className }: CardImageProps) => {

  return (
    <div className={cn(className)}>
      <img src={src} alt={alt} className="w-full object-cover" />
    </div>
  );
};
const getChildrenOfType = (children: ReactNode, type: React.ElementType) => {
  return Children.toArray(children).filter(
    (child) =>
      isValidElement(child) &&
      child.type === type 
  );
};

const getVariant = ({ children, border, rounded, borderType }: { children: ReactNode[], border?: boolean, rounded?: boolean, borderType?: BorderVariant }) => {
  const childrenTypes = {
    image: getChildrenOfType(children, CardImage),
    header: getChildrenOfType(children, CardHeader),
    content: getChildrenOfType(children, CardContent),
    footer: getChildrenOfType(children, CardFooter),
  };

  if (childrenTypes.image && childrenTypes.image.length === 1) {
    return 'image-only';
  }

  if (childrenTypes.header && childrenTypes.header.length === 1) {
    return 'with-header';
  }

  if (childrenTypes.footer && childrenTypes.footer.length === 1) {
    return 'with-footer';
  }

  if (childrenTypes.content && childrenTypes.content.length === 1) {
    return 'only-content';
  }
  
  if (childrenTypes.content && childrenTypes.image) {
    return 'with-image-embedded';
  }
  
  if (childrenTypes.footer && childrenTypes.header ) {
    return 'with-header-and-footer';
  }

  if (border && rounded) return 'border-rounded';
  if (border && borderType && borderType !== 'default') return `border-${borderType}`;
  if (border) return 'border-solid';
  if (rounded) return 'rounded';
  return 'default';
} 
  
const COMPONENT = 'Card';

export const Card:FC<CardProps> = ({ border, rounded, borderType, children, className, ...props }) => {
     const hasImage = Children.toArray(children).some(
        (child) =>
        isValidElement(child) &&
        child.type === CardImage 
    ) && Children.toArray(children).length === 1;
      const trackEvent = useTrackingComponent();  

      useEffect(() => {
          trackEvent({
              name: COMPONENT,
              action: Events.USE,
              variant: getVariant({
                children: Children.toArray(children),
                border,
                rounded,
                borderType,
              }) || 'default',
          });
      }, []);
      
    return (
        <div className={cn(
            'w-full max-w-md bg-white gap-1 p-7 border-none shadow-md duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl', 
            bordersType[borderType || 'default'],
            {
               '!border-2 border-solid': border,
               'rounded-2xl': rounded,
               '!p-0': hasImage
            },
            className
            )} {...props}>
            {children}
        </div>
    )
}



