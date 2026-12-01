// @ts-nocheck
import { withSearch } from "@/lib/search";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui";
import { useViewer } from "@/viewer";
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDown, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import type { Paginated } from '@/types';


export const TableContainer = ({ children, className }: { children: React.ReactNode, className?: string; }) => {
    return (
        <div className={cn("p-4 pb-0 relative", className)}>
            {children}
        </div>
    )
}


export const Table = ({ children, className }: { children: React.ReactNode; className?: string; }) => {
    return (
        <div className={cn("w-full overflow-x-auto", className)}>
            <div className="min-w-full w-auto text-sm flex flex-col gap-y-2 mb-3">
                {children}
            </div>
        </div>
    )
}

export const TableToolbar = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <div className={cn("mb-1", className)}>
            {children}
        </div>
    )
}


export const Thead = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <div className={className}>
            {children}
        </div>
    )
}


export const Tbody = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <div className={className}>
            {children}
        </div>
    )
}


export const Tr = ({ className, children, onClick }: { className?: string, children: React.ReactNode, onClick?: () => void }) => {
    return (
        // <div className={cn("flex gap-x-0 justify-evenly min-w-max", className)} onClick={onClick}>
        <div className={cn("flex justify-center gap-x-0", className)} onClick={onClick}>
            {children}
        </div>
    )
}


export const Th = ({ className, children, colName, width = "1fr" }: { className?: string, children: React.ReactNode, colName?: string, width?: string | number }) => {
    const navigate = useNavigate();
    const { url } = useViewer();

    const searchParams = new URLSearchParams(url.split('?')[1]);
    const currentSortBy = searchParams.get('sortBy');
    const currentSortDirection = searchParams.get('sortDirection') || 'asc';


    const handleSort = () => {
        let newSortDirection = 'asc';

        if (currentSortBy === colName) {
            newSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
        }

        navigate(withSearch(url, {
            sortBy: colName,
            sortDirection: newSortDirection,
        }), { replace: true });
    };

    if (
        colName === undefined ||
        colName?.toLocaleLowerCase() === 'image' ||
        colName?.toLocaleLowerCase() === 'product_type'
    ) {
        return <div className={cn("h-10 px-4 flex items-center justify-center flex-shrink-0", className)} style={{ width: width, minWidth: width }} />;
    }

    return (
        <div className={cn("h-10 px-4 flex items-center justify-center flex-shrink-0", className)} onClick={handleSort} style={{ width: width, minWidth: width }}>
            <div>
                <span
                    // className={`flex w-fit gap-1 text-[12px] uppercase text-center font-medium text-[#7A8194] dark:text-gray-200 hover:rounded-3xl border hover:border-gray-300 hover:bg-[#F6F6F8] dark:hover:bg-[#242a3d] px-3 py-1 cursor-pointer ${currentSortBy === colName ? 'bg-[#F6F6F8] dark:bg-[#242a3d] border-gray-300 rounded-3xl' : 'border-transparent'}`}
                    className={`flex w-fit gap-1 text-[12px] uppercase text-center font-medium text-[#7A8194] dark:text-gray-200 hover:rounded-3xl border hover:border-gray-300 hover:bg-[#F6F6F8] dark:hover:bg-[#242a3d] px-0 py-1 cursor-pointer ${currentSortBy === colName ? 'bg-[#F6F6F8] dark:bg-[#242a3d] border-gray-300 rounded-3xl' : 'border-transparent'}`}
                >
                    {children}
                    {currentSortBy === colName && (
                        <ChevronDown
                            className={`transition-transform ${currentSortDirection === 'asc' ? 'rotate-0' : 'rotate-180'}`}
                            size={15}
                        />
                    )}
                </span>
            </div>
        </div>
    )
}


export const Td = ({ className, children, width = "1fr" }: { className?: string, children: React.ReactNode, width?: string | number }) => {
    return (
        // <div className={cn("first:rounded-l-xl last:rounded-r-xl text-center bg-table-row px-3 py-4 flex items-center justify-center flex-shrink-0 [&:has([role=checkbox])]:pr-0", className)} style={{ width: width, minWidth: width }}>
        <div className={cn("first:rounded-l-xl last:rounded-r-xl text-center bg-table-row px-0 py-4 flex items-center justify-center flex-shrink-0 [&:has([role=checkbox])]:pr-0", className)} style={{ width: width, minWidth: width }}>
            <div>
                {children}
            </div>
        </div>
    )
}

export const TdCheckbox = ({ ids, setIds, entityId }: { ids: number[], setIds: (ids: number[]) => void, entityId: number }) => {
    return (
        <Td width={50}>
            <Checkbox
                id={String(entityId)}
                className="cursor-pointer shadow border-[#A1ADB9] data-[state=checked]:bg-[#157CE9] data-[state=checked]:border-none"
                onCheckedChange={(checked) => {
                    if (checked) {
                        setIds([...ids, entityId]);
                    } else {
                        setIds(ids.filter((id) => id !== entityId));
                    }
                }}
                checked={ids.includes(entityId)}
            />
        </Td>
    )
}



interface PaginatorProps {
    dataset: Paginated<unknown>;
    textPrevious?: string;
    textNext?: string;
}

export const Paginator = ({ dataset, textPrevious, textNext }: PaginatorProps) => {
    const navigate = useNavigate();

    const { url } = useViewer();

    const newUrl = (() => {
        try {
            const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;
            const urlObj = new URL(fullUrl);
            urlObj.searchParams.delete('contact');
            return urlObj.pathname + urlObj.search;
        } catch (error) {
            console.error('Error processing URL:', error);
            return url;
        }
    })();

    return (
        <div className="mt-4 flex justify-center items-center">
            <nav>
                <ul className="pagination flex gap-1">
                    <Button
                        disabled={dataset.current_page === 1}
                        onClick={() =>
                            navigate(withSearch(newUrl, { page: dataset.current_page - 1 }), { replace: true })
                        }
                        variant="outline"
                        size="sm"
                        className={cn("flex items-center justify-center rounded-full",
                            textPrevious ? 'gap-1 !pr-3' : "w-8 h-8",
                            dataset.current_page === 1 ?
                                "text-gray-400 bg-gray-100 cursor-not-allowed" :
                                "text-[#38425F] bg-white shadow-md cursor-pointer"
                        )}
                    >
                        <ChevronLeftIcon size={20} /> {textPrevious && textPrevious}
                    </Button>
                    {renderPaginationLinks(dataset, (page: number) =>
                        navigate(withSearch(newUrl, { page }), { replace: true })
                    )}
                    <Button
                        disabled={dataset.current_page === dataset.last_page}
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            navigate(withSearch(newUrl, { page: dataset.current_page + 1 }), { replace: true })
                        }
                        className={cn("flex items-center justify-center rounded-full",
                            textNext ? 'gap-1 !pl-3' : "w-8 h-8",
                            dataset.current_page === dataset.last_page ?
                                "text-gray-400 bg-gray-100 cursor-not-allowed" :
                                "text-[#38425F] bg-white shadow-md cursor-pointer"
                        )}
                    >
                        {textNext && textNext} <ChevronRightIcon size={20} />
                    </Button>
                </ul>
            </nav>
        </div >
    )
}


const renderPaginationLinks = (dataset: Paginated<unknown>, goToPage: (page: number) => void) => {
    const totalPages = dataset.last_page;
    const currentPage = dataset.current_page;
    const maxVisiblePages = 6;

    let pages: (number | string)[] = [];

    if (totalPages <= maxVisiblePages) {
        pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
        const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (startPage > 1) {
            pages.push(1, 2, "...");
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        if (endPage < totalPages) {
            pages.push("...", totalPages - 1, totalPages);
        }
    }

    return pages.map((page, i) => {
        if (page === "...") {
            return (
                <span key={i} className="px-3 py-1 text-gray-500">
                    ...
                </span>
            );
        }

        return (
            <Button
                key={i}
                variant="outline"
                size="sm"
                disabled={page === currentPage}
                onClick={() => goToPage(page as number)}
                className={cn("font-medium text-sm w-8 h-8 rounded-full",
                    page === currentPage
                        ? "text-white bg-gray-900 border-blue-200 flex items-center justify-center shadow-md"
                        : "text-[#38425F] bg-white flex items-center justify-center shadow-md cursor-pointer"
                )}
            >
                {page}
            </Button>
        );
    });
};