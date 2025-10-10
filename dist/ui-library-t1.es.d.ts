import { ButtonHTMLAttributes } from 'react';
import { ClassProp } from 'class-variance-authority/types';
import { FC } from 'react';
import { ForwardRefExoticComponent } from 'react';
import { HTMLAttributes } from 'react';
import { InputHTMLAttributes } from 'react';
import { JSX } from 'react/jsx-runtime';
import { ReactNode } from 'react';
import { Ref } from 'react';
import { RefAttributes } from 'react';
import { VariantProps } from 'class-variance-authority';

export declare const Button: ForwardRefExoticComponent<Omit<ButtonProps, "ref"> & RefAttributes<HTMLButtonElement>>;

declare const button: (props?: ({
    variant?: string | null | undefined;
    outline?: boolean | null | undefined;
    rounded?: string | null | undefined;
    size?: string | null | undefined;
    full?: boolean | null | undefined;
    disabled?: boolean | null | undefined;
    loading?: boolean | null | undefined;
} & ClassProp) | undefined) => string;

export declare interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
    variant?: "primary" | "secondary" | "default" | "danger";
    size?: "sm" | "md" | "lg";
    full?: boolean;
    outline?: boolean;
    disabled?: boolean;
    rounded?: string;
    loading?: boolean;
    loadingMessage?: ReactNode;
    rightIcon?: ReactNode;
    leftIcon?: ReactNode;
    ref?: Ref<HTMLButtonElement>;
}

export declare const Card: FC<CardProps>;

export declare const CardContent: FC<CardSectionProps>;

export declare const CardFooter: FC<CardSectionProps>;

export declare const CardHeader: FC<CardSectionProps>;

export declare const CardImage: ({ src, alt, className }: CardImageProps) => JSX.Element;

export declare interface CardImageProps {
    src: string;
    alt?: string;
    className?: string;
    position?: "top" | "bottom";
}

export declare interface CardProps extends HTMLAttributes<HTMLDivElement> {
    border?: boolean;
    borderType?: 'solid' | 'dotted' | 'dashed' | 'default';
    rounded?: boolean;
    children?: ReactNode;
}

export declare interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
    className?: string;
    separator?: boolean;
}

export declare const Input: FC<InputProps>;

export declare interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    name: string;
    type?: 'text' | 'email' | 'password';
    error?: boolean;
    success?: boolean;
    message?: ReactNode;
    disabled?: boolean;
    placeholder?: string;
    label?: string;
    rounded?: boolean;
    ref?: Ref<HTMLInputElement>;
    value?: string;
    full?: boolean;
}

export declare const Modal: FC<ModalProps>;

export declare const ModalContent: FC<ModalSectionProps>;

export declare const ModalFooter: FC<ModalSectionProps>;

export declare const ModalHeader: FC<ModalHeaderProps>;

export declare interface ModalHeaderProps extends ModalSectionProps {
    onClose: () => void;
}

export declare interface ModalProps extends HTMLAttributes<HTMLDivElement> {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    size?: "sm" | "md" | "lg";
    header?: ReactNode;
    separator?: boolean;
}

export declare interface ModalSectionProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    separator?: boolean;
}

export { }
