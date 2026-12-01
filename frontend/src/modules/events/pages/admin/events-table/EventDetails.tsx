// @ts-nocheck
import { useNavigate } from "react-router-dom";

import type { SlideImage } from 'yet-another-react-lightbox';
import { Heart, X, Bookmark, MapPin, Calendar, Users, Target, ExternalLink, Medal, Award, Star, Pencil, Trash } from 'lucide-react';
import { jFormatDate } from '@/utils';
import { format } from 'date-fns';

import type { Event } from '@/types';

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"


// Mock data para enriquecer la experiencia
const mockEventData = {
    googleMapsUrl: "https://maps.google.com/?q=",
    registrationUrl: "https://eventbrite.com/",
    socialMedia: {
        facebook: "https://facebook.com/",
        instagram: "https://instagram.com/",
        twitter: "https://twitter.com/"
    },
    sponsors: [
        { name: "Nike", logo: "https://via.placeholder.com/60x30/000000/FFFFFF?text=NIKE" },
        { name: "Adidas", logo: "https://via.placeholder.com/60x30/000000/FFFFFF?text=ADIDAS" },
        { name: "Garmin", logo: "https://via.placeholder.com/60x30/000000/FFFFFF?text=GARMIN" }
    ],
    prizes: [
        { position: 1, prize: "$5,000 + Trofeo", icon: "🥇" },
        { position: 2, prize: "$3,000 + Medalla", icon: "🥈" },
        { position: 3, prize: "$1,000 + Medalla", icon: "🥉" }
    ],
    participants: {
        registered: 156,
        max: 200,
        leaders: [
            { name: "Carlos Rodríguez", time: "1:23:45", category: "Elite" },
            { name: "María González", time: "1:25:12", category: "Elite" },
            { name: "Juan Pérez", time: "1:26:33", category: "Master" }
        ]
    },
    weather: {
        temperature: "22°C",
        condition: "Soleado",
        icon: "☀️"
    },
    elevation: {
        start: "1,200m",
        max: "2,800m",
        total: "+1,600m"
    }
};

interface Props {
    selectedEvent: Event | null;
    setSelectedEvent: (event: Event | null) => void;
    setImages: (images: SlideImage[]) => void;
    handlerLightbox: () => void;
}

export const EventDetails = ({ selectedEvent, setSelectedEvent, setImages, handlerLightbox }: Props) => {
    const navigate = useNavigate();
    return (
        <div className="w-2/5">
            {selectedEvent ? (
                <div className="flex flex-col gap-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                        {/* Event Header */}
                        <div className="relative h-48 bg-gradient-to-br from-slate-600 to-slate-700 overflow-hidden">
                            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-white z-10">
                                    <h2 className="text-2xl font-bold mb-2">{selectedEvent.name}</h2>
                                    <p className="text-lg opacity-90">{selectedEvent.event_type.name}</p>
                                </div>
                            </div>

                            <div className="absolute top-4 left-4 flex gap-2">
                                <span
                                    className="cursor-pointer flex items-center gap-1 text-white text-sm font-medium underline hover:text-blue-200 transition-colors duration-200"
                                    onClick={() => navigate(`/events/${selectedEvent.slug}`)}
                                    title="Ver evento completo"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Ver evento
                                </span>
                            </div>


                            <div className="absolute top-4 right-[40%] flex gap-2">

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className="cursor-pointer p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all duration-200">
                                            <Users className="w-4 h-4 text-black" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Participantes</p>
                                    </TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className="cursor-pointer p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all duration-200">
                                            <Pencil className="w-4 h-4 text-black" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Editar</p>
                                    </TooltipContent>
                                </Tooltip>

                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className="cursor-pointer p-2 bg-red-700 bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all duration-200">
                                            <Trash className="w-4 h-4 text-white" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Eliminar</p>
                                    </TooltipContent>
                                </Tooltip>




                            </div>

                            <div className="absolute top-4 right-4 flex gap-2">
                                <button className="cursor-pointer p-2 bg-red-700 bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all duration-200" onClick={() => setSelectedEvent(null)}>
                                    <X className="w-4 h-4 text-white" />
                                </button>
                            </div>
                        </div>

                        {/* Event Content */}
                        <div className="p-6 space-y-6">
                            {/* Description */}
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
                                    <Bookmark className="w-4 h-4 text-slate-500" />
                                    Descripción
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {selectedEvent.description || `¡Prepárate para una experiencia deportiva inolvidable! ${selectedEvent.name} es un evento que combina desafío, aventura y camaradería. Perfecto para atletas de todos los niveles.`}
                                </p>
                            </div>

                            {/* Key Information */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                    <MapPin className="w-5 h-5 text-slate-500" />
                                    <div>
                                        <p className="font-medium text-slate-800 dark:text-slate-100">{selectedEvent.location || 'Centro Deportivo Municipal'}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{selectedEvent.state}, {selectedEvent.country}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                    <Calendar className="w-5 h-5 text-slate-500" />
                                    <div>
                                        <p className="font-medium text-slate-800 dark:text-slate-100">
                                            {jFormatDate(selectedEvent.start_date)}
                                        </p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Inicio: {format(selectedEvent.start_date, 'HH:mm')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                    <Users className="w-5 h-5 text-slate-500" />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-slate-800 dark:text-slate-100">
                                                {mockEventData.participants.registered} / {mockEventData.participants.max}
                                            </span>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                                {Math.round((mockEventData.participants.registered / mockEventData.participants.max) * 100)}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                                            <div
                                                className="bg-slate-500 dark:bg-slate-400 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${(mockEventData.participants.registered / mockEventData.participants.max) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Categories */}
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
                                    <Target className="w-4 h-4 text-slate-500" />
                                    Categorías
                                </h3>
                                <div className="space-y-2">
                                    {(selectedEvent.event_distances ?? []).length === 0 ? (
                                        <p className="text-sm text-slate-400">Sin categorías</p>
                                    ) : (
                                        (selectedEvent.event_distances ?? []).map((distance) => (
                                            <div key={distance.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    {getCategoryIcon(distance.name ?? '')}
                                                    <span className="font-medium text-slate-700 dark:text-slate-300">{distance.name}</span>
                                                </div>
                                                <span className="font-semibold text-slate-600 dark:text-slate-400">
                                                    {distance.distance ? `${distance.distance}km` : '—'}
                                                </span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Registration CTA */}
                            <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg text-center">
                                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">
                                    ¡Inscríbete Ahora!
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                    Solo quedan {mockEventData.participants.max - mockEventData.participants.registered} cupos disponibles
                                </p>
                                <button className="cursor-pointer w-full bg-slate-700 hover:bg-slate-800 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200">
                                    Inscribirse - $45.000
                                </button>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex gap-2">
                                <button className="cursor-pointer flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    Mapa
                                </button>
                                <button className="cursor-pointer flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2">
                                    <ExternalLink className="w-4 h-4" />
                                    Reglamento
                                </button>
                            </div>
                        </div>

                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                        <img
                            src={selectedEvent?.image_url || ''}
                            alt={selectedEvent?.name || ''}
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={() => {
                                setImages([{ src: selectedEvent?.image_url || '', alt: selectedEvent?.name || '' }])
                                handlerLightbox();
                            }}
                        />
                    </div>
                </div>

            ) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 flex items-center justify-center h-96">
                    <div className="text-center text-slate-500 dark:text-slate-400">
                        <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium mb-2">Selecciona un evento</h3>
                        <p className="text-sm">Haz clic en cualquier fila de la tabla para ver los detalles</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const getCategoryIcon = (categoryName: string) => {
    if (categoryName.toLowerCase().includes('elite')) return <Star className="w-4 h-4 text-amber-500" />;
    if (categoryName.toLowerCase().includes('master')) return <Award className="w-4 h-4 text-slate-600" />;
    if (categoryName.toLowerCase().includes('recreativo')) return <Heart className="w-4 h-4 text-rose-400" />;
    return <Medal className="w-4 h-4 text-slate-500" />;
};