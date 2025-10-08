

import { forwardRef, type ButtonHTMLAttributes, type FC } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from '../utils';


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

const button = cva('inline-flex justify-center text-black px-5 py-3 text-sm font-medium', {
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
    },
    compoundVariants: [
      { variant: "primary", outline: true, className: "border-blue-500 text-blue-500 hover:bg-blue-500" },
      { variant: "secondary", outline: true, className: "border-green-500 text-green-500 hover:bg-green-500" },
      { variant: "default", outline: true, className: "border-gray-600 text-gray-600 hover:bg-gray-600" },
      { variant: "danger", outline: true, className: "border-red-600 text-red-600 hover:bg-red-600" },
    ],
    defaultVariants: {
        variant: 'outline',
        rounded: 'md',
        size: 'md',
    }
})

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
    variant?: string;
    status?: string
    size?: string;
    full?: boolean
    outline?: boolean
    rounded?: string
} 


export const Button: FC<IButtonProps> = forwardRef<HTMLButtonElement, IButtonProps>(
    ({ children, variant, outline, className, size, full, rounded, ...props }: IButtonProps ) => {
        return (
            <button
                className={cn(button({  variant, outline, className, size, full, rounded }))}
                {...props}
            >
                {children}
            </button>
        )
    }   
);


 