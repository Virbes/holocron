// @ts-nocheck
import { useState, useEffect, useRef } from 'react';
import { Head } from "@/components/Head";
import { useViewer } from "@/viewer";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';
import { AdminLayout } from '@/layouts/admin/AdminLayout';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';

// Tab Components
import { GeneralInfoTab } from './tabs/GeneralInfoTab';
import { FilesTab } from './tabs/FilesTab';
import { DescriptionTab } from './tabs/DescriptionTab';
import { PrizeDescriptionTab } from './tabs/PrizeDescriptionTab';
import { SponsorsTab } from './tabs/SponsorsTab';
import { CategoriesTab } from './tabs/CategoriesTab';
import { RoutesTab } from './tabs/RoutesTab';
import { CompletionStatusTab } from './tabs/CompletionStatusTab';

import type { Event, EventType, SharedData } from '@/types';

interface Props {
    event?: Event;
    eventTypes: EventType[];
    categories: Array<{ value: string, label: string }>;
    branches: Array<{ value: string, label: string }>;
    modalities: Array<{ value: string, label: string }>;
}

export default function CreateEvent({
    event,
    eventTypes,
    categories,
    branches,
    modalities
}: Props) {

    const [activeTab, setActiveTab] = useState<string>('general');
    const hasInitializedTab = useRef(false);
    const { flash } = useViewer();

    // URL / flash / primer tab incompleto (solo en la carga inicial)
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const tabParam = urlParams.get('tab');
        const flashTab = typeof flash?.tab === 'string' ? flash.tab : null;

        if (tabParam) {
            setActiveTab(tabParam);
            hasInitializedTab.current = true;
            return;
        }

        if (flashTab) {
            setActiveTab(flashTab);
            hasInitializedTab.current = true;
            return;
        }

        if (!hasInitializedTab.current && event) {
            const checks = event.completion_checks || {};
            const firstIncomplete = Object.keys(checks).find(key => !checks[key]);
            if (firstIncomplete) {
                const tabMap: Record<string, string> = {
                    'general_info': 'general',
                    'files': 'files',
                    'description': 'description',
                    'prize_description': 'prize',
                    'sponsors': 'sponsors',
                    'categories': 'categories',
                    'routes': 'routes'
                };
                setActiveTab(tabMap[firstIncomplete] || 'general');
            }
            hasInitializedTab.current = true;
        }
    }, [event, flash]);

    const tabs = [
        {
            id: 'general',
            label: 'Información General',
            check: event?.completion_checks?.general_info,
            required: true
        },
        {
            id: 'files',
            label: 'Carga de Archivos',
            check: event?.completion_checks?.files,
            required: true
        },
        {
            id: 'description',
            label: 'Descripción del Evento',
            check: event?.completion_checks?.description,
            required: true
        },
        {
            id: 'prize',
            label: 'Descrip. de Premiación',
            check: event?.completion_checks?.prize_description,
            required: true
        },
        {
            id: 'sponsors',
            label: 'Patrocinadores',
            check: event?.completion_checks?.sponsors,
            required: false
        },
        {
            id: 'categories',
            label: 'Categorías',
            check: event?.completion_checks?.categories,
            required: true
        },
        {
            id: 'routes',
            label: 'Rutas del Evento',
            check: event?.completion_checks?.routes,
            required: true
        },
        {
            id: 'completion',
            label: 'Estado de Completitud',
            check: null,
            required: false
        }
    ];

    const getTabIcon = (tab: typeof tabs[0]) => {
        if (tab.id === 'completion') {
            return event?.completion_status === 'published' ?
                <CheckCircle className="w-4 h-4 text-green-600" /> :
                <AlertCircle className="w-4 h-4 text-yellow-600" />;
        }

        if (tab.check === true) {
            return <CheckCircle className="w-4 h-4 text-green-600" />;
        } else if (tab.check === false && tab.required) {
            return <AlertCircle className="w-4 h-4 text-red-600" />;
        } else if (tab.check === false) {
            return <Circle className="w-4 h-4 text-gray-400" />;
        }

        return <Circle className="w-4 h-4 text-gray-400" />;
    };

    return (
        <AdminLayout>
            <Head title={event ? `Editar Evento: ${event.name}` : 'Crear Evento'} />

            <div className="w-11/12 mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        {event ? `Editar Evento: ${event.name}` : 'Crear Nuevo Evento'}
                    </h1>

                    {event && (
                        <div className="mt-2 flex items-center gap-4">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                ID: {event.event_id || 'Pendiente'}
                            </span>
                            <span className={`px-2 py-1 rounded-full border text-xs font-medium ${event.completion_status === 'published'
                                    ? 'bg-green-100 text-green-800'
                                    : event.completion_status === 'ready_to_publish'
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-gray-100 text-gray-800'
                                }`}>
                                {event.completion_status === 'published' ? 'Publicado' :
                                    event.completion_status === 'ready_to_publish' ? 'Listo para Publicar' :
                                        'Borrador'}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                Completitud: {event.completion_percentage || 0}%
                            </span>
                        </div>
                    )}
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 gap-1 mb-6">
                        {tabs.map((tab) => (
                            <TabsTrigger
                                key={tab.id}
                                value={tab.id}
                                className="flex items-center gap-2 text-xs lg:text-sm cursor-pointer"
                            >
                                {getTabIcon(tab)}
                                <span className="hidden sm:inline">{tab.label}</span>
                                <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="general">
                        <GeneralInfoTab
                            event={event}
                            eventTypes={eventTypes}
                            modalities={modalities}
                        />
                    </TabsContent>

                    <TabsContent value="files">
                        <FilesTab event={event} />
                    </TabsContent>

                    <TabsContent value="description">
                        <DescriptionTab event={event} />
                    </TabsContent>

                    <TabsContent value="prize">
                        <PrizeDescriptionTab event={event} />
                    </TabsContent>

                    <TabsContent value="sponsors">
                        <SponsorsTab event={event} />
                    </TabsContent>

                    <TabsContent value="categories">
                        <CategoriesTab
                            event={event}
                            categories={categories}
                            branches={branches}
                        />
                    </TabsContent>

                    <TabsContent value="routes">
                        <RoutesTab event={event} />
                    </TabsContent>

                    <TabsContent value="completion">
                        <CompletionStatusTab event={event} />
                    </TabsContent>
                </Tabs>
            </div>
        </AdminLayout>
    );
}