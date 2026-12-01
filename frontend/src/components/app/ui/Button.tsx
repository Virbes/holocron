// @ts-nocheck
import type { ComponentProps } from 'react';
import { Button as ButtonShadcn } from '@/components/ui/button';
import { LoaderCircle } from 'lucide-react';

import { cn } from '@/lib/utils';

interface SubmitProps {
    processing: boolean;
    textProcessing?: string;
    children: React.ReactNode;
    className?: string;
    type?: 'submit' | 'button';
    onClick?: () => void;
    disabled?: boolean;
}

export const Submit = ({ processing, textProcessing = 'Guardando...', children, className, type = 'submit', onClick, disabled }: SubmitProps) => {
    return (
        <ButtonShadcn
            type={type}
            disabled={processing || disabled}
            className={cn('cursor-pointer', className)}
            onClick={onClick}
        >
            {processing ? (
                <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    {textProcessing}
                </>
            ) : (
                <>
                    {children}
                </>
            )}
        </ButtonShadcn>
    )
}




type ButtonProps = ComponentProps<typeof ButtonShadcn>;

export const Button = ({ className, ...props }: ButtonProps) => {
    return (
        <ButtonShadcn
            {...props}
            className={cn('cursor-pointer rounded-full bg-slate-600 hover:bg-slate-500', className)}
        />
    );
};


interface GradiendButtonProps {
    children: React.ReactNode;
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

export const GradiendButton = ({ children, type = 'button', onClick, disabled, className }: GradiendButtonProps) => {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={cn("px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105", className)}
        >
            {children}
        </button>
    )
}