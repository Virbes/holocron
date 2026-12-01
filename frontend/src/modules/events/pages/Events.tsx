// @ts-nocheck
import { withSearch } from "@/lib/search";
import { useNavigate } from "react-router-dom";

import { useCallback, useEffect, useState } from 'react';
import PublicLayout from '@/layouts/public/PublicLayout';
import ParticipantLayout from '@/layouts/participant/ParticipantLayout';

import {
    Star,
    Heart,
    Award,
    Medal,
    Search,
} from 'lucide-react';

import { EventsGrid } from './EventsGrid';
import type { Event, Paginated } from '@/types';

interface Props {
    events: Paginated<Event>;
    layout: 'public' | 'participant';
}

export default function Events({ events, layout }: Props) {
    const navigate = useNavigate();
    const [search, setSearch] = useState<string | null>(null);

    const handleSearch = useCallback(() => {
        navigate(withSearch("/events", { search }), { replace: true });
    }, [search]);

    useEffect(() => {
        if (search === null) return;

        const timeoutId = setTimeout(() => {
            handleSearch();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [search, handleSearch]);

    const Layout = layout === 'public' ? PublicLayout : ParticipantLayout;

    return (
        <Layout>
            <div className="container mx-auto min-h-screen">
                <section className="flex flex-col overflow-auto">
                    <div className="p-6 md:p-8">
                        <div className="text-center mb-6">
                            <h1 className="text-4xl font-bold text-slate-800 mb-4">
                                Eventos Próximos
                            </h1>
                            <p className="text-lg text-slate-600">
                                Descubre y participa en las mejores competencias deportivas
                            </p>
                        </div>

                        <div className="mb-8">
                            <div className="w-6/12 relative mx-auto">
                                <input
                                    id="search"
                                    name="search"
                                    autoFocus
                                    type="text"
                                    placeholder="Buscar evento por nombre, ubicación o categoría..."
                                    className="w-full p-3 pl-12 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-400 text-lg transition-all duration-200 bg-white"
                                    value={search || ''}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                                    <Search className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        {events.data.length === 0 ? (
                            <div className="text-center text-slate-500 py-12">
                                No se encontraron eventos que coincidan con tu búsqueda.
                            </div>
                        ) : (
                            <>
                                {/* <EventsTable events={events} selectedEvent={selectedEvent} onSelectEvent={handleSelectEvent} /> */}
                                <EventsGrid events={events} layout={layout} />
                            </>
                        )}
                    </div>
                </section>
            </div>
        </Layout>
    );
}


export const getCategoryIcon = (categoryName: string) => {
    if (categoryName.toLowerCase().includes('elite')) return <Star className="w-4 h-4 text-amber-500" />;
    if (categoryName.toLowerCase().includes('master')) return <Award className="w-4 h-4 text-slate-600" />;
    if (categoryName.toLowerCase().includes('recreativo')) return <Heart className="w-4 h-4 text-rose-400" />;
    return <Medal className="w-4 h-4 text-slate-500" />;
};