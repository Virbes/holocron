// @ts-nocheck
import { Head } from "@/components/Head";
import PublicLayout from '@/layouts/public/PublicLayout';
import {
    Calendar,
    MapPin,
    Clock,
    Trophy,
    Users,
    Flag,
    Medal,
    Camera,
    Building2
} from 'lucide-react';

interface Event {
    id: number;
    name: string;
    slug: string;
    event_id: string;
    location: string;
    place?: string;
    start_date: string;
    end_date: string;
    image_url?: string;
    description?: string;
    detailed_description?: string;
    race_type: string;
    modality: string;
    price: number;
    event_categories: Array<{
        id: number;
        name: string;
        distance: number;
        category: string;
        branch: string;
    }>;
    files?: Array<{
        id: number;
        file_type: string;
        file_path: string;
        original_name: string;
    }>;
    sponsors?: Array<{
        id: number;
        name: string;
        logo_path: string;
        website_url?: string;
    }>;
}

interface Result {
    id: number;
    position: number;
    overall_position: number;
    net_time: string;
    pace_per_km: number;
    participant: {
        user: {
            firstname: string;
            lastname: string;
            fullname: string;
            email: string;
        };
    };
    category: {
        name: string;
    };
    status: string;
}

interface Props {
    event: Event;
    resultsByCategory: { [key: string]: Result[] };
    overallResults: Result[];
}

export default function Result({ event, resultsByCategory, overallResults }: Props) {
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

    const formatPace = (pacePerKm: number) => {
        const minutes = Math.floor(pacePerKm);
        const seconds = Math.round((pacePerKm - minutes) * 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const getPositionIcon = (position: number) => {
        switch (position) {
            case 1:
                return <Trophy className="h-6 w-6 text-yellow-500 fill-current" />;
            case 2:
                return <Medal className="h-6 w-6 text-gray-400" />;
            case 3:
                return <Medal className="h-6 w-6 text-amber-600" />;
            default:
                return <span className="text-lg font-bold text-gray-600">#{position}</span>;
        }
    };

    const getPositionColor = (position: number) => {
        switch (position) {
            case 1:
                return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
            case 2:
                return 'bg-gradient-to-r from-gray-300 to-gray-400 text-white';
            case 3:
                return 'bg-gradient-to-r from-amber-500 to-amber-600 text-white';
            default:
                return 'bg-gray-50 text-gray-900';
        }
    };

    const eventImages = event.files?.filter(file => file.file_type === 'event_image') || [];

    return (
        <PublicLayout>
            <Head title={`Resultados - ${event.name}`} />
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-30"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Event Info */}
                        <div className="text-white">
                            <div className="flex items-center mb-4">
                                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                                    {event.event_id}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                {event.name}
                            </h1>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center">
                                    <Calendar className="h-6 w-6 mr-3 text-yellow-400" />
                                    <span className="text-lg">{formatDate(event.start_date)}</span>
                                </div>

                                <div className="flex items-center">
                                    <Clock className="h-6 w-6 mr-3 text-green-400" />
                                    <span className="text-lg">{formatTime(event.start_date)}</span>
                                </div>

                                <div className="flex items-center">
                                    <MapPin className="h-6 w-6 mr-3 text-red-400" />
                                    <span className="text-lg">{event.location}</span>
                                </div>

                                <div className="flex items-center">
                                    <Flag className="h-6 w-6 mr-3 text-purple-400" />
                                    <span className="text-lg">{event.race_type}</span>
                                </div>
                            </div>
                        </div>

                        {/* Event Image */}
                        <div className="relative">
                            {event.image_url ? (
                                <img
                                    src={event.image_url}
                                    alt={event.name}
                                    className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                                />
                            ) : (
                                <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center">
                                    <Trophy className="h-24 w-24 text-white opacity-80" />
                                </div>
                            )}

                            {/* Floating stats */}
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-gray-900">
                                        {overallResults.length}
                                    </div>
                                    <div className="text-sm text-gray-600">Participantes</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Event Details */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Categories */}
                        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                <Users className="h-6 w-6 mr-3 text-blue-600" />
                                Categorías
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {event.event_categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100"
                                    >
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            {category.name}
                                        </h3>
                                        <div className="flex items-center text-gray-600">
                                            <Flag className="h-5 w-5 mr-2" />
                                            <span>{category.distance} km</span>
                                        </div>
                                        {category.branch && (
                                            <div className="mt-2">
                                                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                                                    {category.branch}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Overall Results */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                <Trophy className="h-6 w-6 mr-3 text-yellow-600" />
                                Clasificación General
                            </h2>

                            {overallResults.length === 0 ? (
                                <div className="text-center py-12">
                                    <Trophy className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                                    <p className="text-gray-600">No hay resultados disponibles</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {overallResults.slice(0, 10).map((result, index) => (
                                        <div
                                            key={result.id}
                                            className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 hover:shadow-md ${getPositionColor(result.position)}`}
                                            style={{
                                                animationDelay: `${index * 100}ms`,
                                                animation: 'slideInRight 0.5s ease-out forwards'
                                            }}
                                        >
                                            <div className="flex items-center">
                                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mr-4">
                                                    {getPositionIcon(result.position)}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg">
                                                        {result.participant.user.fullname}
                                                    </h3>
                                                    <p className="text-sm opacity-80">
                                                        {result.distance.name}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <div className="font-bold text-lg">
                                                    {result.net_time}
                                                </div>
                                                <div className="text-sm opacity-80">
                                                    {formatPace(result.pace_per_km)}/km
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Event Stats */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                Estadísticas del Evento
                            </h3>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Participantes</span>
                                    <span className="font-semibold">{overallResults.length}</span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Categorías</span>
                                    <span className="font-semibold">{event.event_categories.length}</span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Modalidad</span>
                                    <span className="font-semibold capitalize">{event.modality}</span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Distancia Total</span>
                                    <span className="font-semibold">
                                        {event.event_categories.reduce((sum, cat) => sum + cat.distance, 0)} km
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Event Images */}
                        {eventImages.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    <Camera className="h-5 w-5 mr-2 text-blue-600" />
                                    Galería
                                </h3>

                                <div className="grid grid-cols-2 gap-3">
                                    {eventImages.map((file) => (
                                        <img
                                            key={file.id}
                                            src={`/storage/${file.file_path}`}
                                            alt={file.original_name}
                                            className="w-full h-24 object-cover rounded-lg hover:scale-105 transition-transform duration-200"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sponsors */}
                        {event.sponsors && event.sponsors.length > 0 && (
                            <div className="bg-white rounded-2xl shadow-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    <Building2 className="h-5 w-5 mr-2 text-purple-600" />
                                    Patrocinadores
                                </h3>

                                <div className="space-y-3">
                                    {event.sponsors.map((sponsor) => (
                                        <div key={sponsor.id} className="flex items-center">
                                            <img
                                                src={`/storage/${sponsor.logo_path}`}
                                                alt={sponsor.name}
                                                className="w-8 h-8 object-contain mr-3"
                                            />
                                            <span className="text-sm text-gray-600">{sponsor.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Results by Category */}
            {Object.keys(resultsByCategory).length > 0 && (
                <div className="bg-gray-50 py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Resultados por Categoría
                        </h2>

                        <div className="space-y-12">
                            {Object.entries(resultsByCategory).map(([categoryId, results]) => (
                                <div key={categoryId} className="bg-white rounded-2xl shadow-lg p-8">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-6">
                                        {results[0]?.distance.name}
                                    </h3>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b border-gray-200">
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Pos.</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Participante</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Tiempo</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Ritmo</th>
                                                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Estado</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {results.map((result) => (
                                                    <tr key={result.id} className="border-b border-gray-100 hover:bg-gray-50">
                                                        <td className="py-3 px-4">
                                                            <div className="flex items-center">
                                                                {getPositionIcon(result.position)}
                                                            </div>
                                                        </td>
                                                        <td className="py-3 px-4">
                                                            <div>
                                                                <div className="font-medium text-gray-900">
                                                                    {result.participant.user.fullname}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 px-4 font-mono">
                                                            {result.net_time}
                                                        </td>
                                                        <td className="py-3 px-4 font-mono">
                                                            {formatPace(result.pace_per_km)}/km
                                                        </td>
                                                        <td className="py-3 px-4">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                                Por Definir @Juve
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>
        </PublicLayout>
    )
}
