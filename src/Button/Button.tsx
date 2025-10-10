

import { forwardRef, ReactNode, Ref, useEffect, type ButtonHTMLAttributes, type FC } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from '../utils';
import { useTrackingComponent, Events } from "../hooks/tracking";
const variants: Record<string,string>  = {
    default: 'bg-gray-500 text-white font-bold hover:bg-gray-500/80',
    primary: 'bg-blue-500 text-white font-bold hover:bg-blue-500/80',
    secondary: 'bg-green-500 text-white font-bold hover:bg-green-500/80',
    danger: 'bg-red-600 text-white font-bold hover:bg-red-600/80',

}
const rounded:  Record<string,string>  = {
    basic: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-2xl",
    full: "rounded-full"
}
const sizes: Record<string,string>  = {
    default: "h-10 px-4 py-2",
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-8 text-md",
    lg: "h-14 px-12 text-lg",
}

const button = cva('inline-flex shadow-xs hover:shadow-lg justify-center text-black px-5 py-3 text-sm font-medium', {
    variants: {
        variant: variants,
        outline: {
            true: "border border-input bg-transparent text-slate-600 hover:bg-slate-400 hover:text-white"
        },
        rounded,
        size: sizes,
        full: {
            true: 'w-full',
        },
        disabled: {
            true: "!cursor-not-allowed",    
        },
        loading: {
            true: "!cursor-progress opacity-75",
        }
    },
    compoundVariants: [
      { variant: "primary", outline: true, className: "border-blue-500 text-blue-500 hover:bg-blue-500" },
      { variant: "secondary", outline: true, className: "border-green-500 text-green-500 hover:bg-green-500" },
      { variant: "default", outline: true, className: "border-gray-600 text-gray-600 hover:bg-gray-600" },
      { variant: "danger", outline: true, className: "border-red-600 text-red-600 hover:bg-red-600" },
        
      { disabled: true, class: "!border-gray-400 !cursor-not-allowed hover:!bg-gray-400" },
    ],
    defaultVariants: {
        variant: 'outline',
        rounded: 'md',
        size: 'md',
        disabled: false,
        loading: false,
    }
})

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
    variant?: "primary" | "secondary" | "default" | "danger";
    size?: "sm" | "md" | "lg";
    full?: boolean;
    outline?: boolean;
    disabled?: boolean;
    rounded?: string;
    loading?: boolean;
    loadingMessage?: ReactNode;
    rightIcon?: ReactNode;
    leftIcon?: ReactNode
    ref?: Ref<HTMLButtonElement>;
} 


const PointAnimated = ()=>['.'.repeat(4)].map((item)=> <span className="animate-ping delay-200">{item}</span>);
const COMPONENT = 'Button';

export const Button: FC<ButtonProps> = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, variant, outline, className, size, full, rounded, disabled, leftIcon, rightIcon, ref, loading, loadingMessage, ...props }: ButtonProps ) => {
        const trackEvent = useTrackingComponent();

         useEffect(() => {
            trackEvent({
                name: COMPONENT,
                action: Events.USE,
                variant: variant || 'default',
            });
        }, []);

        const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
            trackEvent({
                name: COMPONENT,
                action: Events.CLICK,
                variant: variant,
            });
            if (props.onClick) {
                props.onClick(e);
            }
            return e;
        }

        // const handleOver = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        //     trackEvent({
        //         name: COMPONENT,
                // action: Events.HOVER,
        //         variant: variant,
        //     });
        //     if (props.onMouseOver) {
        //         props.onMouseOver(e);
        //     }
        //     return e;
        // }
    

        return (
            <button
                ref={ref}
                disabled={disabled || loading}
                className={cn(button({  variant, outline, className, size, full, rounded, disabled, loading }))}
                onClick={handleClick}
                // onMouseOver={handleOver}
                // onFocus={handleFocus}
                {...props}
            >
                {leftIcon && !loading && (
                    <span className="mr-2 flex items-center">{leftIcon}</span>
                )}
                {
                    loading ? (
                        loadingMessage || (
                            <span className="gap-2">
                                Loading
                                {PointAnimated()}
                            </span>
                        )
                    )
                    : children}
                {rightIcon && !loading && (
                    <span className="ml-2 flex items-center">{rightIcon}</span>
                )}
            </button>
        )
    }   
);


 