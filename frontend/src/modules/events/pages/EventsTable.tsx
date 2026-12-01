// @ts-nocheck
import { useNavigate } from "react-router-dom";

import {
    Calendar,
    Target,
    Zap,
    Mountain,
    Bike,
    Flag,
} from 'lucide-react';

import type { Event, Paginated } from '@/types';
import { jFormatDate } from '@/utils';
import { truncateText } from '@/utils';
import { Badge } from "@/components/ui/badge"
import { Avatarx, Button } from '@/components/app/ui';
import { Paginator, PublicTable, PublicTbody, PublicTd, PublicThead, PublicTr } from '@/components/app/datatable';
import { getCategoryIcon } from './Events';

/** Columnas en partes de 12 (como w-1/12). Deben sumar 12 para ocupar el 100%. */
const defaultColumns = [
    { width: 1, colName: 'image', label: 'IMAGEN' },
    { width: 1, colName: 'id', label: 'ID' },
    { width: 2, colName: 'event_type', label: 'TIPO DE EVENTO' },
    { width: 2, colName: 'name', label: 'NOMBRE', className: '' },
    { width: 1, colName: 'categories', label: 'CATEGORÍAS' },
    { width: 1, colName: 'start_date', label: 'FECHA' },
    { width: 1, colName: 'action', label: 'ACCIÓN' },
];

interface Props {
    events: Paginated<Event>;
    onSelectEvent: (event: Event) => void;
    selectedEvent: Event | null;
}

export const EventsTable = ({ events, onSelectEvent, selectedEvent }: Props) => {
    const navigate = useNavigate();
    const getEventTypeIcon = (typeName: string) => {
        switch (typeName.toLowerCase()) {
            case 'carrera': return <Target className="w-4 h-4 text-slate-600" />;
            case 'ciclismo': return <Bike className="w-4 h-4 text-slate-600" />;
            case 'triatlón': return <Zap className="w-4 h-4 text-slate-600" />;
            case 'montaña': return <Mountain className="w-4 h-4 text-slate-600" />;
            case 'aventura': return <Flag className="w-4 h-4 text-slate-600" />;
            default: return <Target className="w-4 h-4 text-slate-600" />;
        }
    }

    return (
        <>
            <PublicTable columns={defaultColumns} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto p-0">
                <PublicThead className="bg-slate-50 border-b border-slate-200" />

                <PublicTbody>
                    {events.data.map((event) => (
                        <PublicTr
                            key={event.id}
                            className={`cursor-pointer transition-all duration-200 ${selectedEvent?.id === event.id
                                ? 'bg-slate-200 border-l-4 border-l-slate-400'
                                : ''
                                }`}
                            onClick={() => onSelectEvent(event)}
                        >
                            {defaultColumns.map((col) => {
                                const value = (() => {
                                    switch (col.colName) {
                                        case 'image': return (
                                            <div className="flex flex-col gap-1 items-center justify-center">
                                                <Avatarx
                                                    className="rounded-full w-14 h-14 border-2 border-slate-200 shadow-sm"
                                                    src={event.image_url || ''}
                                                    alt={event.name}
                                                    fallback={event.name || 'H'}
                                                    lightbox={false}
                                                />
                                                {!event.price && (
                                                    <Badge variant="default" className="bg-[#155DFC] text-[10px]">
                                                        ¡Gratis!
                                                    </Badge>
                                                )}
                                            </div>
                                        )

                                        case 'id': return (
                                            <span className="font-medium text-slate-600">
                                                #{event.id}
                                            </span>
                                        )

                                        case 'event_type': return (
                                            <div className="flex items-center gap-2">
                                                {getEventTypeIcon(event.event_type.name)}
                                                <span className="font-medium text-slate-700">
                                                    {event.event_type.name}
                                                </span>
                                            </div>
                                        )

                                        case 'name': return (
                                            <div className="font-semibold text-slate-800 text-base text-left w-full">
                                                {truncateText(event.name, 60)}
                                            </div>
                                        )

                                        case 'categories': return (
                                            <div className="flex flex-wrap gap-1 justify-center">
                                                {event.event_categories.map((category, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium"
                                                    >
                                                        {getCategoryIcon(category.name)}
                                                        {category.name}
                                                    </span>
                                                ))}
                                            </div>
                                        )

                                        case 'start_date': return (
                                            <div className="flex flex-col items-center">
                                                <Calendar className="w-4 h-4 text-slate-500 mb-1" />
                                                <span className="font-medium text-slate-700 text-sm">
                                                    {jFormatDate(event.start_date)}
                                                </span>
                                            </div>
                                        )

                                        case 'action': return (
                                            <Button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/events/${event.slug}`);
                                                }}
                                            >
                                                Ver Detalles
                                            </Button>
                                        )

                                        default:
                                            return null;
                                    }
                                })();

                                return <PublicTd key={col.colName} column={col}>{value}</PublicTd>;
                            })}
                        </PublicTr>
                    ))}
                </PublicTbody>
            </PublicTable>
            <Paginator dataset={events} />
        </>
    )
}