// @ts-nocheck
import { Link } from "react-router-dom";
import { MapPin } from 'lucide-react';

import type { Event } from '@/types';
import { differenceInDays } from 'date-fns';

const PLACEHOLDER_IMAGE =
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop';

interface Props {
    event: Event;
    layout: 'public' | 'participant';
}

export const EventCard = ({ event, layout }: Props) => {
    const imageUrl = event.image_url ?? event.image ?? PLACEHOLDER_IMAGE;
    const description = event.detailed_description ?? event.description ?? '';
    const daysUntilEvent = differenceInDays(new Date(event.start_date), new Date());

    const toRoute = layout === 'public' ? `/events/${event.slug}` : `/events/${event.slug}`;

    return (
        <div className="p-0.5 rounded-2xl hover:ring-2 hover:ring-gray-900 transition-all duration-300 hover:scale-105">
            <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg">
                {/* Imagen */}
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={event.name}
                        className="h-full w-full object-cover transition-transform duration-300"
                    />
                    {/* Degradado sobre la imagen (transparente arriba → oscuro abajo) */}
                    <div
                        className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/50 to-transparent"
                        aria-hidden
                    />

                    <span className="absolute top-4 right-0 rounded-l-full bg-slate-600 px-3 py-1 text-xs font-semibold text-white ">
                        {daysUntilEvent} días restantes
                    </span>
                </div>

                {/* Contenido sobre el degradado */}
                <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 p-5 pt-16">
                    <h3 className="text-xl font-bold leading-tight text-white drop-shadow-sm">
                        {event.name}
                    </h3>
                    {description && (
                        <p className="line-clamp-3 text-sm leading-relaxed text-white/95">
                            {description.replace(/<[^>]*>/g, '').trim() || 'Sin descripción'}
                        </p>
                    )}

                    {/* Tags: rating y/o duración / tipo */}
                    <div className="flex flex-wrap items-center gap-2">
                        {/* Opcional: valoración (ej. "Guest Favorite" o estrellas) */}
                        {event.event_type?.name && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                {/* <Trophy className="h-3.5 w-3.5" /> */}
                                <img src="/images/icons/sneaker.svg" className="h-3.5 w-3.5 -scale-x-100" />
                                {event.event_type?.name}
                            </span>
                        )}
                        {event.place && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                <MapPin className="h-3.5 w-3.5" />
                                {event.place}
                            </span>
                        )}
                    </div>

                    {/* Botón */}
                    <Link
                        to={toRoute}
                        className="cursor-pointer text-center mt-1 w-full rounded-3xl bg-white text-gray-900 px-4 py-2.5 font-semibold transition-colors hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-white/30"
                    >
                        Ver evento
                    </Link>
                </div>
            </article>
        </div>
    );
};
