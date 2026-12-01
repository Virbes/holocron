// @ts-nocheck
import { withSearch } from "@/lib/search";
import { useNavigate } from "react-router-dom";

import type { SlideImage } from 'yet-another-react-lightbox';
import { useCallback, useEffect, useState } from 'react';
import { AdminLayout } from '@/layouts/admin/AdminLayout';
import { useToggle } from '@/hooks/useToggle';
import { format } from 'date-fns';

import {
    Calendar,
    Star,
    Heart,
    Target,
    Award,
    Zap,
    Mountain,
    Bike,
    Medal,
    Flag,
    Search,
    Menu,
    Eye,
    Pencil,
    Trash,
    Users,
    Plus,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


import { Avatarx, LightBox, Toast } from '@/components/app/ui';
import { Paginator, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from '@/components/app/datatable';


import { EventDetails } from './EventDetails';

import type { Event, Paginated } from '@/types';

interface Props {
    events: Paginated<Event>;
}

const defaultColumns = [
    { width: '80px', colName: 'image', label: 'IMAGEN' },
    { width: '100px', colName: 'id', label: 'ID' },
    { width: '100px', colName: 'event_type', label: 'TIPO DE EVENTO' },
    { width: '100px', colName: 'name', label: 'NOMBRE' },
    { width: '100px', colName: 'categories', label: 'CATEGORÍAS' },
    { width: '100px', colName: 'start_date', label: 'FECHA' },
    { width: '100px', colName: 'admin', label: 'ADMIN' },
];

export default function Events({ events }: Props) {
    const navigate = useNavigate();
    const [search, setSearch] = useState<string | null>(null);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    const [isOpenLightbox, handlerLightbox] = useToggle(false);
    const [images, setImages] = useState<SlideImage[]>([]);

    const handleSelectEvent = (event: Event) => {
        setSelectedEvent(event);
        scrollTo({ top: 0, behavior: 'smooth' });
    }

    const handleEditEvent = (event: Event) => {
        navigate(`/admin/events/${event.id}/edit`);
    };

    const handleDeleteEvent = (event: Event) => {
        if (!confirm(`¿Estás seguro de querer eliminar el evento "${event.name}"?`)) {
            return;
        }

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            onSuccess: () => {
                if (selectedEvent?.id === event.id) {
                    setSelectedEvent(null);
                }
                Toast.success('Evento eliminado correctamente');
            },
            onError: () => {
                Toast.error('Error al eliminar el evento');
            },
        });
    };

    const handleSearch = useCallback(() => {
        navigate(withSearch("/admin/events", { search }), { replace: true });
    }, [search]);

    useEffect(() => {
        if (search === null) return;

        const timeoutId = setTimeout(() => {
            handleSearch();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [search, handleSearch]);

    const getEventTypeIcon = (typeName: string) => {
        switch (typeName.toLowerCase()) {
            case 'carrera': return <Target className="w-4 h-4 text-slate-600" />;
            case 'ciclismo': return <Bike className="w-4 h-4 text-slate-600" />;
            case 'triatlón': return <Zap className="w-4 h-4 text-slate-600" />;
            case 'montaña': return <Mountain className="w-4 h-4 text-slate-600" />;
            case 'aventura': return <Flag className="w-4 h-4 text-slate-600" />;
            default: return <Target className="w-4 h-4 text-slate-600" />;
        }
    };

    return (
        <AdminLayout>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-6 py-8">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                            Eventos Próximos
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400">
                            Descubre y participa en las mejores competencias deportivas
                        </p>

                        <Button variant="outline" className="mt-4 bg-[#101828] text-white hover:bg-[#414040] hover:text-white cursor-pointer" onClick={() => navigate("/admin/events/create")}>
                            <Plus className="w-4 h-4 mr-2 text-white" />
                            Crear Evento
                        </Button>
                    </div>

                    {/* Search Section */}
                    <div className="mb-8">
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Buscar evento por nombre, ubicación o categoría..."
                                className="w-full p-4 pl-12 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-400 text-lg transition-all duration-200 bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                                value={search || ''}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                                <Search className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    {events.data.length === 0 && (
                        <div className="text-center text-slate-500 dark:text-slate-400">
                            No se encontraron eventos que coincidan con tu búsqueda.
                        </div>
                    )}

                    {/* Main Content - 2 Columns Layout */}
                    {events.data.length > 0 && (
                        <div className="flex gap-8">
                            {/* Left Column - Events Table (60%) */}
                            <div className="w-3/5">
                                <TableContainer className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-x-auto p-0">
                                    <Table className="w-full">
                                        <Thead>
                                            <Tr className="bg-slate-50 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
                                                {defaultColumns.map((col, index) => (
                                                    <Th
                                                        key={index}
                                                        colName={col.colName}
                                                        className="text-slate-700 dark:text-slate-300 font-medium text-sm"
                                                    >
                                                        {col.label}
                                                    </Th>
                                                ))}
                                            </Tr>
                                        </Thead>

                                        <Tbody>
                                            {events.data.map((event) => (
                                                <Tr
                                                    key={event.id}
                                                    className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-all duration-200 ${selectedEvent?.id === event.id
                                                        ? 'bg-slate-100 dark:bg-slate-700/70 border-l-4 border-l-slate-400'
                                                        : ''
                                                        }`}
                                                    onClick={() => handleSelectEvent(event)}
                                                >
                                                    {defaultColumns.map((col) => {
                                                        const value = (() => {
                                                            switch (col.colName) {
                                                                case 'image':
                                                                    return (
                                                                        <div className="flex items-center justify-center p-2">
                                                                            <Avatarx
                                                                                className="rounded-full w-14 h-14 border-2 border-slate-200 dark:border-slate-600 shadow-sm"
                                                                                src={event.image_url || ''}
                                                                                alt={event.name}
                                                                                fallback={event.name || 'H'}
                                                                                lightbox={false}
                                                                            />
                                                                        </div>
                                                                    );

                                                                case 'id':
                                                                    return (
                                                                        <span className="px-4 py-4 font-medium text-slate-600 dark:text-slate-400 text-center">
                                                                            #{event.id}
                                                                        </span>
                                                                    );

                                                                case 'event_type':
                                                                    return (
                                                                        <div className="px-4 py-4 flex items-center gap-2">
                                                                            {getEventTypeIcon(event.event_type.name)}
                                                                            <span className="font-medium text-slate-700 dark:text-slate-300">
                                                                                {event.event_type.name}
                                                                            </span>
                                                                        </div>
                                                                    );

                                                                case 'name':
                                                                    return (
                                                                        <span className="px-4 py-4 font-semibold text-slate-800 dark:text-slate-100 text-base">
                                                                            {event.name}
                                                                        </span>
                                                                    );

                                                                case 'categories':
                                                                    return (
                                                                        <div className="px-4 py-4">
                                                                            <div className="flex flex-wrap gap-1">
                                                                                {(event.event_distances ?? []).length === 0 ? (
                                                                                    <span className="text-xs text-slate-400">Sin categorías</span>
                                                                                ) : (
                                                                                    (event.event_distances ?? []).map((distance) => (
                                                                                        <span
                                                                                            key={distance.id}
                                                                                            className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md text-xs font-medium"
                                                                                        >
                                                                                            {getCategoryIcon(distance.name ?? '')}
                                                                                            {distance.name}
                                                                                        </span>
                                                                                    ))
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    );

                                                                case 'start_date':
                                                                    return (
                                                                        <div className="px-4 py-4 text-center">
                                                                            <div className="flex flex-col items-center">
                                                                                <Calendar className="w-4 h-4 text-slate-500 mb-1" />
                                                                                <span className="font-medium text-slate-700 dark:text-slate-300 text-sm">
                                                                                    {format(event.start_date, 'dd/MM/yyyy')}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    );

                                                                case 'admin':
                                                                    return (
                                                                        <div onClick={(e) => e.stopPropagation()}>
                                                                            <DropdownMenu>
                                                                                <DropdownMenuTrigger asChild>
                                                                                    <Button variant="outline" className="cursor-pointer">
                                                                                        <Menu />
                                                                                    </Button>
                                                                                </DropdownMenuTrigger>
                                                                                <DropdownMenuContent className="w-56" align="start">
                                                                                    <DropdownMenuLabel>Acciones de Administrador</DropdownMenuLabel>
                                                                                    <DropdownMenuGroup>
                                                                                        <DropdownMenuItem>
                                                                                            Ver
                                                                                            <DropdownMenuShortcut>
                                                                                                <Eye />
                                                                                            </DropdownMenuShortcut>
                                                                                        </DropdownMenuItem>
                                                                                        <DropdownMenuItem>
                                                                                            Participantes
                                                                                            <DropdownMenuShortcut>
                                                                                                <Users />
                                                                                            </DropdownMenuShortcut>
                                                                                        </DropdownMenuItem>
                                                                                        <DropdownMenuItem
                                                                                            className="cursor-pointer"
                                                                                            onClick={() => handleEditEvent(event)}
                                                                                        >
                                                                                            Editar
                                                                                            <DropdownMenuShortcut>
                                                                                                <Pencil />
                                                                                            </DropdownMenuShortcut>
                                                                                        </DropdownMenuItem>
                                                                                        <DropdownMenuItem
                                                                                            className="cursor-pointer text-red-600 focus:text-red-600"
                                                                                            onClick={() => handleDeleteEvent(event)}
                                                                                        >
                                                                                            Eliminar
                                                                                            <DropdownMenuShortcut>
                                                                                                <Trash />
                                                                                            </DropdownMenuShortcut>
                                                                                        </DropdownMenuItem>
                                                                                    </DropdownMenuGroup>
                                                                                </DropdownMenuContent>
                                                                            </DropdownMenu>
                                                                        </div>
                                                                    );

                                                                default:
                                                                    return null;
                                                            }
                                                        })();

                                                        return <Td key={col.colName} width={col.width}>{value}</Td>;
                                                    })}
                                                </Tr>
                                            ))}
                                        </Tbody>
                                    </Table>
                                </TableContainer>

                                <Paginator dataset={events} />
                            </div>

                            {/* Right Column - Event Details (40%) */}
                            <EventDetails setImages={setImages} handlerLightbox={handlerLightbox} selectedEvent={selectedEvent} setSelectedEvent={setSelectedEvent} />
                        </div>
                    )}
                </div>
            </div>

            <LightBox images={images} open={isOpenLightbox} handler={handlerLightbox} />
        </AdminLayout>
    );
}


const getCategoryIcon = (categoryName: string) => {
    if (categoryName.toLowerCase().includes('elite')) return <Star className="w-4 h-4 text-amber-500" />;
    if (categoryName.toLowerCase().includes('master')) return <Award className="w-4 h-4 text-slate-600" />;
    if (categoryName.toLowerCase().includes('recreativo')) return <Heart className="w-4 h-4 text-rose-400" />;
    return <Medal className="w-4 h-4 text-slate-500" />;
};