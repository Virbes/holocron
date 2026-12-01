// @ts-nocheck
import type { Event } from '@/types';

import { EventCard } from '@/modules/events/components/EventCard';

interface Props {
    nextEvents: Event[];
}

export const NextEvent = ({ nextEvents }: Props) => {
    if (!nextEvents.length) {
        return (
            <div className="w-8/12 mx-auto">
                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-95 text-gray-200 text-center font-medium p-4">
                    Actualmente no hay eventos programados. ¡Vuelve pronto!
                </div>
            </div>
        )
    };

    return (
        <div className="w-8/12 mx-auto">

            <h2 className="text-3xl font-bold text-center my-8 text-slate-600">Próximos eventos</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 my-8">
                {nextEvents.map((event) => (
                    <EventCard
                        key={event.id}
                        event={event}
                    />
                ))}
            </div>
        </div>
    )
}