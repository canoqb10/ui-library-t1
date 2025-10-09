import { type FC, HTMLAttributes, ReactNode, Children, isValidElement } from "react";
import { cn } from '../utils';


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
    dotted: '!border-dotted', 
    dashed: '!border-dashed',
} as const;

type BorderVariant = keyof typeof bordersType;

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


export const Card:FC<CardProps> = ({ border, rounded, borderType, children, className, ...props }) => {
     const hasImage = Children.toArray(children).some(
        (child) =>
        isValidElement(child) &&
        child.type === CardImage 
    ) && Children.toArray(children).length === 1;

    return (
        <div className={cn(
            'w-full max-w-md bg-white gap-1 p-7 border-none shadow-md duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl', 
            bordersType[borderType as BorderVariant],
            {
               '!border-2 !border-solid': border,
               'rounded-2xl': rounded,
               '!p-0': hasImage
            },
            className
            )} {...props}>
            {children}
        </div>
    )
}



