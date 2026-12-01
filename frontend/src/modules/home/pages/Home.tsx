// @ts-nocheck
import PublicLayout from '@/layouts/public/PublicLayout';
import ParticipantLayout from '@/layouts/participant/ParticipantLayout';
import { OrganizerLayout } from '@/layouts/organizer/OrganizerLayout';

import { Hero } from '../components/Hero';
import { NextEvent } from '../components/NextEvent';

import type { Event } from '@/types';

interface Props {
    nextEvents: Event[];
    layout: 'public' | 'participant' | 'organizer';
}

export default function Home({ nextEvents, layout }: Props) {
    const Layout = layout === 'public'
        ? PublicLayout
        : layout === 'organizer'
            ? OrganizerLayout
            : ParticipantLayout;

    return (
        <Layout>
            <Hero />
            <NextEvent nextEvents={nextEvents} />
        </Layout>
    );
}
