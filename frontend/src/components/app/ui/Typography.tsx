// @ts-nocheck
import { cn } from '@/lib/utils';

import type { } from '@/types';

export const H1 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h1 className={cn("font-primary text-2xl font-bold", className)}>{children}</h1>
    )
}

export const H2 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h2 className={cn("font-primary text-xl font-bold", className)}>{children}</h2>
    )
}

export const H3 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h3 className={cn("font-primary text-lg font-bold", className)}>{children}</h3>
    )
}

export const H4 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h4 className={cn("font-primary text-base font-bold", className)}>{children}</h4>
    )
}

export const H5 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h5 className={cn("font-primary text-sm font-bold", className)}>{children}</h5>
    )
}

export const H6 = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <h6 className={cn("font-primary text-xs font-bold", className)}>{children}</h6>
    )
}


export const Paragraph = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <p className={cn("font-primary text-sm", className)}>{children}</p>

    )
}

export const Span = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <span className={cn("font-primary text-xs text-gray-600", className)}>{children}</span>
    )
}

export const Strong = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <strong className={cn("font-primary text-sm font-bold text-gray-800", className)}>{children}</strong>
    )
}