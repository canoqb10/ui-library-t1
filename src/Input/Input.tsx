import clsx from "clsx";
import { forwardRef, ReactNode, Ref, type InputHTMLAttributes, type FC, useCallback, useEffect } from "react";
import { cn } from '../utils';
import { useTrackingComponent, Events } from "../hooks/tracking";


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

const variants = {
    default: 'default',
    rounded: 'rounded',
    disabled: 'disabled',
    error: 'error',
    success: 'success',
    full: 'full',
    label: 'label',
} as const;

const getVariant = (props: Record<keyof typeof variants, boolean | string | undefined>) => {
    if (props.error) return variants.error;
    if (props.success) return variants.success;
    if (props.disabled) return variants.disabled;
    if (props.rounded) return variants.rounded;
    if (props.full) return variants.full;
    if (props.label) return variants.label;
    return variants.default;
}

const COMPONENT = 'Input';

export const Input:FC<InputProps> = forwardRef<HTMLInputElement, InputProps>(
    ({ type, error, name, success, message, disabled, placeholder, full, rounded, label, value, className, ...props }, ref) => {
        useEffect(() => {
            trackEvent({
                name: COMPONENT,
                action: Events.USE,
                variant: getVariant({
                    default: true,
                    rounded,
                    success,
                    error,
                    disabled,
                    full,
                    label,
                }),
            });
        }, []);

         const validEmail = type === 'email' ? emailRegex.test(value || ''): false;
         const classValues = {
            'rounded-lg': rounded ,
            '!border-gray-600 opacity-75 cursor-not-allowed': disabled,
            'border-red-500': error, 
            'border-green-500': success || validEmail, 
        }
        const trackEvent = useTrackingComponent();

         const handleFocus = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
            trackEvent({
                name: COMPONENT,
                action: Events.FOCUS,
                variant: getVariant({
                    default: true,
                    rounded,
                    success,
                    error,
                    disabled,
                    full,
                    label,
                }),
            });
            return e;
        }, [trackEvent, rounded, success, error, disabled, full, label]);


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
                        value={value}
                        onFocus={handleFocus}
                        className={cn({'w-full': full}, 'border-1 py-1 px-4 hover:shadow-md hover:border-blue-500', classValues, className)}
                        {...props}
                    />
                    {
                        (success || validEmail) && <span className="text-green-500 ml-2 animate-bounce">
                        <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10" /></svg>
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


