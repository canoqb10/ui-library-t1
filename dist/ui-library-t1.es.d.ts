import { ButtonHTMLAttributes } from 'react';
import { ClassProp } from 'class-variance-authority/types';
import { FC } from 'react';
import { PropsWithChildren } from 'react';
import { VariantProps } from 'class-variance-authority';

export declare const Button: FC<IButtonProps>;

declare const button: (props?: ({
    color?: string | null | undefined;
    variant?: string | null | undefined;
    size?: string | null | undefined;
} & ClassProp) | undefined) => string;

export declare const Card: FC<PropsWithChildren>;

declare interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
    variant?: string;
    color?: string;
    status?: string;
    size?: string;
}

export declare const Input: FC<PropsWithChildren>;

export declare const Modal: FC<PropsWithChildren>;

export { }
