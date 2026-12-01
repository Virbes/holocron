// @ts-nocheck
import { Paginator } from '@/components/app/datatable';
import { EventCard } from '../components/EventCard';

import type { Paginated, Event } from '@/types';

interface Props {
    events: Paginated<Event>;
    layout: 'public' | 'participant';
}
export const EventsGrid = ({ events, layout }: Props) => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                {events.data.map((event) => (
                    <EventCard
                        key={event.id}
                        event={event}
                        layout={layout}
                    />
                ))}
            </div>

            <br />
            <Paginator dataset={events} />
        </div>
    );
};
