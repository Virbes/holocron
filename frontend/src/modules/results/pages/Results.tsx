// @ts-nocheck
import { Link } from "react-router-dom";
import { Head } from "@/components/Head";
import PublicLayout from '@/layouts/public/PublicLayout';
import ParticipantLayout from '@/layouts/participant/ParticipantLayout';
import { Calendar, MapPin, Trophy, Clock, Users } from 'lucide-react';

interface Event {
    id: number;
    name: string;
    slug: string;
    event_id: string;
    location: string;
    start_date: string;
    end_date: string;
    image_url?: string;
    race_type: string;
    modality: string;
    price: number;
    event_categories: Array<{
        name: string;
        distance: number;
    }>;
}

interface Props {
    events: Event[];
    layout: 'public' | 'participant';
}

export default function Results({ events, layout }: Props) {
    const Layout = layout === 'public' ? PublicLayout : ParticipantLayout;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getModalityColor = (modality: string) => {
        return modality === 'virtual' 
            ? 'bg-blue-100 text-blue-800' 
            : 'bg-green-100 text-green-800';
    };

    const getModalityText = (modality: string) => {
        return modality === 'virtual' ? 'Virtual' : 'Presencial';
    };

    return (
        <Layout>
            <Head title="Resultados de Carreras" />
            
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            Resultados de Carreras
                        </h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                            Descubre los resultados de las carreras más emocionantes. 
                            Revisa los tiempos, posiciones y logros de todos los participantes.
                        </p>
                        <div className="mt-8 flex justify-center">
                            <Trophy className="h-12 w-12 text-yellow-400 animate-bounce" />
                        </div>
                    </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-400 rounded-full opacity-20 animate-pulse delay-500"></div>
            </div>

            {/* Events Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {events.length === 0 ? (
                    <div className="text-center py-16">
                        <Trophy className="mx-auto h-24 w-24 text-gray-300 mb-4" />
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                            No hay resultados disponibles
                        </h3>
                        <p className="text-gray-600">
                            Las carreras aparecerán aquí una vez que hayan terminado y se publiquen los resultados.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Carreras Completadas
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Explora los resultados de las carreras que ya han finalizado
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {events.map((event, index) => (
                                <div
                                    key={event.id}
                                    className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                        animation: 'fadeInUp 0.6s ease-out forwards'
                                    }}
                                >
                                    {/* Event Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        {event.image_url ? (
                                            <img
                                                src={event.image_url}
                                                alt={event.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                                                <Trophy className="h-16 w-16 text-white opacity-80" />
                                            </div>
                                        )}
                                        
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                        
                                        {/* Event ID Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                                                {event.event_id}
                                            </span>
                                        </div>
                                        
                                        {/* Modality Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className={`${getModalityColor(event.modality)} px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm`}>
                                                {getModalityText(event.modality)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Event Content */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {event.name}
                                        </h3>
                                        
                                        <div className="space-y-3 mb-6">
                                            <div className="flex items-center text-gray-600">
                                                <Calendar className="h-5 w-5 mr-2 text-blue-500" />
                                                <span className="text-sm">{formatDate(event.start_date)}</span>
                                            </div>
                                            
                                            <div className="flex items-center text-gray-600">
                                                <Clock className="h-5 w-5 mr-2 text-green-500" />
                                                <span className="text-sm">{formatTime(event.start_date)}</span>
                                            </div>
                                            
                                            <div className="flex items-center text-gray-600">
                                                <MapPin className="h-5 w-5 mr-2 text-red-500" />
                                                <span className="text-sm">{event.location}</span>
                                            </div>
                                            
                                            <div className="flex items-center text-gray-600">
                                                <Users className="h-5 w-5 mr-2 text-purple-500" />
                                                <span className="text-sm">
                                                    {event.event_categories.length} Categoría{event.event_categories.length !== 1 ? 's' : ''}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Categories */}
                                        <div className="mb-6">
                                            <div className="flex flex-wrap gap-2">
                                                {event.event_categories.map((category, catIndex) => (
                                                    <span
                                                        key={catIndex}
                                                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                                                    >
                                                        {category.name} ({category.distance}km)
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Button */}
                                        <Link
                                            to={`/results/${event.slug}`}
                                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center group"
                                        >
                                            <Trophy className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                                            Ver Resultados
                                        </Link>
                                    </div>

                                    {/* Hover Effect Border */}
                                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Stats Section */}
            {events.length > 0 && (
                <div className="bg-gray-50 py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <Trophy className="h-8 w-8 text-blue-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">{events.length}</h3>
                                <p className="text-gray-600">Carreras Completadas</p>
                            </div>
                            
                            <div className="text-center">
                                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">
                                    {events.reduce((total, event) => total + event.event_categories.length, 0)}
                                </h3>
                                <p className="text-gray-600">Categorías Totales</p>
                            </div>
                            
                            <div className="text-center">
                                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <Calendar className="h-8 w-8 text-purple-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">
                                    {new Set(events.map(event => event.start_date.split(' ')[0])).size}
                                </h3>
                                <p className="text-gray-600">Fechas Diferentes</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </Layout>
    )
}
