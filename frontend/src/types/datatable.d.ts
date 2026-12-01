export interface Paginated<T> {
    data: T[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    links: any[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

export interface Column {
    colName: string;
    label: string;
    width?: string | number | null;
    sortable?: boolean;
}