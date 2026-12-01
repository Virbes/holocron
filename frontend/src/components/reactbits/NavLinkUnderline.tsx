// @ts-nocheck
type NavLinkUnderlineProps = {
    active: boolean;
    /** Ancho de la línea en píxeles */
    width?: number;
    /** Grosor en píxeles (por defecto 2, como border-b-2) */
    height?: number;
    className?: string;
};

export const NavLinkUnderline = ({
    active,
    width = 32,
    height = 2,
    className = 'bg-white',
}: NavLinkUnderlineProps) => {
    if (!active) return null;

    return (
        <span
            className={`block shrink-0 ${className}`}
            style={{ width: `${width}px`, height: `${height}px` }}
            aria-hidden
        />
    );
};
