// @ts-nocheck
import { withSearch } from "@/lib/search";
import { useNavigate } from "react-router-dom";
import { createContext, useContext } from 'react';
import { useViewer } from "@/viewer";
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Ancho de columna:
 * - **number** (recomendado): partes de 12, como Tailwind w-1/12. Ej: 1 = 1/12, 3 = 3/12.
 *   Todas las columnas con number deben sumar 12 para ocupar el 100%.
 * - **string**: valor CSS (px, fr, %, minmax...). Útil para casos puntuales.
 */
export type PublicTableColumn = {
    width: number | string;
    colName: string;
    label: string;
    /** Aplicado tanto a Th como a Td de esta columna */
    className?: string;
    /** Si false, el Th no será clickeable/sortable. Por defecto true, excepto para image/action */
    sortable?: boolean;
};

const PublicTableContext = createContext<{
    columns: PublicTableColumn[];
    gridTemplateColumns: string;
} | null>(null);

const usePublicTable = () => {
    const ctx = useContext(PublicTableContext);
    if (!ctx) throw new Error('PublicTable components must be used inside PublicTable');
    return ctx;
};

const defaultSortable = (colName: string) => {
    const lower = colName.toLowerCase();
    return lower !== 'image' && lower !== 'action';
};

/** Convierte width a valor CSS para grid. number → Nfr (proporción), string → tal cual. */
const widthToGridValue = (width: number | string): string =>
    typeof width === 'number' ? `${width}fr` : width;

/** Columna flexible: number (fr) o string con "fr". El grid controla el tamaño. */
const isFlexibleColumn = (width: number | string): boolean =>
    typeof width === 'number' || (typeof width === 'string' && width.includes('fr'));

interface PublicTableProps {
    columns: PublicTableColumn[];
    children: React.ReactNode;
    className?: string;
}

/** Contenedor de la tabla. Define las columnas y asegura 100% de ancho sin espacio desaprovechado. */
export const PublicTable = ({ columns, children, className }: PublicTableProps) => {
    const gridTemplateColumns = columns.map((c) => widthToGridValue(c.width)).join(' ');

    return (
        <PublicTableContext.Provider value={{ columns, gridTemplateColumns }}>
            <div className={cn('w-full overflow-x-auto text-sm', className)} role="table">
                {children}
            </div>
        </PublicTableContext.Provider>
    );
};

interface PublicTheadProps {
    className?: string;
}

export const PublicThead = ({ className }: PublicTheadProps) => {
    const { columns, gridTemplateColumns } = usePublicTable();

    return (
        <div
            className={cn('m-0 p-0 w-full min-w-0', className)}
            style={{ display: 'grid', gridTemplateColumns, width: '100%' }}
            role="rowgroup"
        >
            {columns.map((col, index) => (
                <PublicTh key={col.colName} column={col} index={index} />
            ))}
        </div>
    );
};

interface PublicThProps {
    column: PublicTableColumn;
    index: number;
}

const PublicTh = ({ column }: PublicThProps) => {
    const navigate = useNavigate();
    const { url } = useViewer();
    const searchParams = new URLSearchParams(url.split('?')[1] || '');
    const currentSortBy = searchParams.get('sortBy');
    const currentSortDirection = searchParams.get('sortDirection') || 'asc';

    const sortable = column.sortable ?? defaultSortable(column.colName);

    const handleSort = () => {
        if (!sortable) return;

        const isThisColumn = currentSortBy === column.colName;

        if (!isThisColumn) {
            // 1. Columna sin filtro → aplicar desc
            navigate(withSearch(url, { sortBy: column.colName, sortDirection: 'desc' }), { replace: true });
            return;
        }
        if (currentSortDirection === 'desc') {
            // 2. desc → asc
            navigate(withSearch(url, { sortBy: column.colName, sortDirection: 'asc' }), { replace: true });
            return;
        }
        // 3. asc → quitar sortBy y sortDirection de la URL
        const fullUrl = url.startsWith('http') ? url : `${typeof window !== 'undefined' ? window.location.origin : ''}${url}`;
        const urlObj = new URL(fullUrl);
        urlObj.searchParams.delete('sortBy');
        urlObj.searchParams.delete('sortDirection');
        const newUrl = urlObj.pathname + (urlObj.search || '');
        navigate(withSearch(newUrl, {}), { replace: true });
    };

    const baseClass = 'm-0 p-0 flex items-center justify-center flex-shrink-0 min-w-0 overflow-hidden';
    const cellClass = cn(baseClass, column.className);
    const cellStyle = isFlexibleColumn(column.width)
        ? { minWidth: 0 }
        : { width: column.width as string, minWidth: column.width as string };

    if (!sortable) {
        return (
            <div
                className={cellClass}
                style={cellStyle}
                role="columnheader"
            >
                {column.label}
            </div>
        );
    }

    const isSorted = currentSortBy === column.colName;
    const SortIcon = !isSorted
        ? ChevronsUpDown
        : currentSortDirection === 'desc'
            ? ChevronDown
            : ChevronUp;

    return (
        <div
            className={cellClass}
            style={cellStyle}
            role="columnheader"
            onClick={handleSort}
        >
            <span
                className={cn(
                    'flex w-fit gap-1 text-[12px] uppercase text-center font-medium text-slate-600',
                    'hover:rounded-md border hover:border-slate-300 hover:bg-slate-100 px-2 py-1 cursor-pointer transition-colors',
                    isSorted ? 'bg-slate-100 border-slate-300 rounded-md' : 'border-transparent'
                )}
            >
                {column.label}
                <SortIcon className="transition-transform" size={15} />
            </span>
        </div>
    );
};

export const PublicTbody = ({ className, children }: { className?: string; children: React.ReactNode }) => {
    return <div className={cn('m-0 p-0', className)} role="rowgroup">{children}</div>;
};

interface PublicTrProps {
    className?: string;
    children: React.ReactNode;
    onClick?: () => void;
}

export const PublicTr = ({ className, children, onClick }: PublicTrProps) => {
    const { gridTemplateColumns } = usePublicTable();

    return (
        <div
            className={cn('m-0 p-0 w-full min-w-0 border-b border-slate-200/75 hover:bg-slate-50', className)}
            style={{ display: 'grid', gridTemplateColumns, width: '100%' }}
            role="row"
            onClick={onClick}
        >
            {children}
        </div>
    );
};

interface PublicTdProps {
    column: PublicTableColumn;
    children: React.ReactNode;
    className?: string;
}

/** Celda de cuerpo. Usa la misma width y className que la columna. */
export const PublicTd = ({ column, children, className }: PublicTdProps) => {
    const baseClass = 'm-0 p-0 py-4 flex items-center justify-center flex-shrink-0 min-w-0 overflow-hidden text-center';
    const cellClass = cn(baseClass, column.className, className);
    const cellStyle = isFlexibleColumn(column.width)
        ? { minWidth: 0 }
        : { width: column.width as string, minWidth: column.width as string };
    const justify = column.className?.includes('justify-end')
        ? 'justify-end'
        : column.className?.includes('justify-start')
            ? 'justify-start'
            : 'justify-center';

    return (
        <div
            className={cellClass}
            style={cellStyle}
            role="cell"
        >
            <div className={cn('w-full min-w-0 flex items-center', justify)}>{children}</div>
        </div>
    );
};

/** Helper: obtiene la columna por colName para usar con PublicTd en un map. */
export const getColumnByColName = (columns: PublicTableColumn[], colName: string): PublicTableColumn | undefined =>
    columns.find((c) => c.colName === colName);
