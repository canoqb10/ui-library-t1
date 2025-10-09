import clsx from "clsx";
import { forwardRef, ReactNode, Ref, type InputHTMLAttributes, type FC } from "react";
import { cn } from '../utils';


export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    name: string;
    type?: 'text' | 'email' | 'password';
    error?: boolean;
    success?: boolean;
    message?: ReactNode;
    disabled?: boolean;
    placeholder?: string;
    label?: string;
    rounded?:boolean;
    ref?: Ref<HTMLInputElement>
    value?: string
    full?: boolean,
} 

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Input:FC<InputProps> = forwardRef<HTMLInputElement, InputProps>(
    ({ type, error, name, success, message, disabled, placeholder, full, rounded, label, value, className, ...props }, ref) => {
         const validEmail = type === 'email' ? emailRegex.test(value || ''): false;
         const classValues = {
            'rounded-lg': rounded ,
            '!border-gray-600 opacity-75 cursor-not-allowed': disabled,
            'border-red-500': error, 
            'border-green-500': success || validEmail, 
        }

        return (
            <div className={clsx('flex flex-col items-start gap-1', { 'w-full': full})}>
                {label && <label htmlFor={name} className={clsx('ml-1')}>{label}</label>}
                <div className={clsx('flex flex-row items-center', {'w-full': full})}>
                    <input 
                        ref={ref}
                        id={name}
                        name={name}
                        type={type ?? 'text'}
                        placeholder={placeholder}
                        disabled={disabled}
                        className={cn({'w-full': full}, 'border-1 py-1 px-4 hover:shadow-md hover:border-blue-500', classValues, className)}
                        {...props}
                    />
                    {
                        (success || validEmail) && <span className="text-green-500 ml-2 animate-bounce">
                        <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10" /></svg>
                        </span>
                    }
                </div>
                { 
                    message && 
                    <p className={clsx('ml-1', {'text-red-500': error, 'text-blue-500': message })}>
                        {validEmail ? 'Invalid email' :message}
                    </p>
                }
           </div>
        )
    }
)


