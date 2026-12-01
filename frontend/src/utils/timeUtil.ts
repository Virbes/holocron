// @ts-nocheck
/**
 * Formats a date to the 'yyyy-MM-dd' format for input fields.
 * @param date - The date to format (can be a string or a Date object).
 * @returns The date formatted as a string.
 */
export const formatDateForInput = (date: string | Date): string => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export const daysLeft = (date: string | Date): string => {
    const now = new Date();
    const endDate = new Date(date);
    const timeDiff = endDate.getTime() - now.getTime() + (1000 * 60 * 60 * 24);
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return `${daysLeft} days left`;
}

const MONTHS_ES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
] as const;

/**
 * Formatea una fecha como: día(00)/mes(español)/año(YYYY).
 * @param date - Fecha (Date o string parseable).
 * @returns Ej: "22/febrero/2026"
 */
export const jFormatDate = (date: string | Date): string => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = MONTHS_ES[d.getMonth()];
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
}