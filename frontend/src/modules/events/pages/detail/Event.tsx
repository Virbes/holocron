// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { es } from 'date-fns/locale';
import { CheckCircle, FilePlus, UserRound, Venus } from 'lucide-react';
import { Head } from "@/components/Head";
import { useViewer } from "@/viewer";
import PublicLayout from '@/layouts/public/PublicLayout';
import ParticipantLayout from '@/layouts/participant/ParticipantLayout';
import { format, differenceInDays } from 'date-fns';
import { jFormatDate } from '@/utils';
import {
    Calendar,
    MapPin,
    Users,
    Trophy,
    Clock,
    Mountain,
    Route,
    Award,
    Shield,
    Phone,
    Mail,
    Globe,
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    ExternalLink,
    Heart,
    Share2,
    ArrowLeft,
    FileText,
    Check
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EventStats, EventGallery, EventMap, EventCountdown, EventTestimonials } from '@/modules/events/components';

import type { Event, SharedData } from '@/types';

interface Props {
    event: Event;
    layout: 'public' | 'participant';
}

// Mock data para campos que no existen en la BD
const mockEventData = {
    registration_deadline: '2025-09-15T23:59:59Z',
    entry_fee: 45,
    prize_pool: 5000,
    difficulty_level: 'Intermediate' as const,
    terrain_type: 'Montaña y senderos',
    elevation_gain: 850,
    route_map_url: '/images/events/route.png',
    gpx_file_url: '/downloads/event-route.gpx',
    current_participants: 127,
    checkpoints: [
        {
            id: 1,
            name: 'Punto de Partida',
            distance: 0,
            description: 'Zona de salida y registro',
            coordinates: { lat: 40.4168, lng: -3.7038 }
        },
        {
            id: 2,
            name: 'Mirador del Valle',
            distance: 5.2,
            description: 'Vistas panorámicas del valle',
            coordinates: { lat: 40.4180, lng: -3.7040 }
        },
        {
            id: 3,
            name: 'Refugio de Montaña',
            distance: 12.8,
            description: 'Punto de avituallamiento',
            coordinates: { lat: 40.4190, lng: -3.7050 }
        },
        {
            id: 4,
            name: 'Cima Principal',
            distance: 18.5,
            description: 'Punto más alto de la ruta',
            coordinates: { lat: 40.4200, lng: -3.7060 }
        }
    ],
    gallery_images: [
        {
            id: 1,
            src: '/images/events/route.png',
            alt: 'Vista panorámica de la ruta',
            caption: 'Hermosas vistas desde la cima'
        },
        {
            id: 2,
            src: '/images/events/gymperweb_large.jpg',
            alt: 'Participantes en acción',
            caption: 'Momento de la carrera'
        },
        {
            id: 3,
            src: '/images/events/sponsors.png',
            alt: 'Zona de meta',
            caption: 'Llegada al evento'
        }
    ],
    sponsors: [
        {
            id: 1,
            name: 'GymperWeb',
            logo: '/images/events/gymperweb.jpg',
            website: 'https://gymperweb.com',
            description: 'Plataforma líder en rutas de montaña'
        },
        {
            id: 2,
            name: 'Trail Running Pro',
            logo: '/images/events/sponsors.png',
            website: 'https://trailrunningpro.com',
            description: 'Equipamiento profesional para trail running'
        }
    ],
    awards: [
        {
            id: 1,
            name: 'Primer Lugar',
            description: 'Trofeo + Premio en efectivo',
            icon: '🥇',
            value: 1000
        },
        {
            id: 2,
            name: 'Segundo Lugar',
            description: 'Medalla + Premio en efectivo',
            icon: '🥈',
            value: 500
        },
        {
            id: 3,
            name: 'Tercer Lugar',
            description: 'Medalla + Premio en efectivo',
            icon: '🥉',
            value: 250
        }
    ],
    kit_by_organizer: [
        {
            id: 1,
            name: 'Diploma de participación',
            description: 'Diploma de participación',
            is_mandatory: true,
            icon: '✅'
        },
        {
            id: 2,
            name: 'Certificado de participación',
            description: 'Certificado de participación',
            is_mandatory: true,
            icon: '✅'
        },
        {
            id: 3,
            name: 'Dorsal de participación',
            description: 'Dorsal de participación',
            is_mandatory: true,
            icon: '✅'
        },
    ],
    kit_requirements: [
        {
            id: 1,
            name: 'Botella de agua',
            description: 'Mínimo 1L de agua',
            is_mandatory: true,
            icon: '💧'
        },
        {
            id: 2,
            name: 'Chaleco reflectante',
            description: 'Para visibilidad en la ruta',
            is_mandatory: true,
            icon: '🦺'
        },
        {
            id: 3,
            name: 'Teléfono móvil',
            description: 'Para emergencias y tracking',
            is_mandatory: true,
            icon: '📱'
        },
        {
            id: 4,
            name: 'Bastones de trekking',
            description: 'Recomendado para el terreno',
            is_mandatory: false,
            icon: '🏔️'
        }
    ],
    rules: [
        'Respetar siempre las señales de la ruta',
        'No dejar basura en el recorrido',
        'Ayudar a otros participantes en caso de emergencia',
        'Seguir las instrucciones de los organizadores',
        'No cortar camino o salir de la ruta marcada'
    ],
    contact_info: {
        organizer_name: 'Club Deportivo Montaña',
        email: 'info@clubmontana.com',
        phone: '+34 600 123 456',
        website: 'https://clubmontana.com'
    },
    social_media: {
        facebook: 'https://facebook.com/clubmontana',
        instagram: 'https://instagram.com/clubmontana',
        twitter: 'https://twitter.com/clubmontana',
        youtube: 'https://youtube.com/clubmontana'
    },
    testimonials: [
        {
            id: 1,
            name: 'María García',
            avatar: '/images/events/participant1.jpg',
            rating: 5,
            comment: 'Una experiencia increíble. La ruta es desafiante pero las vistas valen la pena. Definitivamente volveré el próximo año.',
            event: 'Trail Running 2024',
            date: 'Septiembre 2024'
        },
        {
            id: 2,
            name: 'Carlos Rodríguez',
            avatar: '/images/events/participant2.jpg',
            rating: 5,
            comment: 'Excelente organización y ambiente familiar. Los checkpoints están bien ubicados y el personal es muy amable.',
            event: 'Trail Running 2024',
            date: 'Septiembre 2024'
        },
        {
            id: 3,
            name: 'Ana López',
            avatar: '/images/events/participant3.jpg',
            rating: 4,
            comment: 'Mi primera vez en este tipo de evento y me encantó. La dificultad era perfecta para mi nivel.',
            event: 'Trail Running 2024',
            date: 'Septiembre 2024'
        }
    ]
};

export default function Event({ event, layout }: Props) {
    const navigate = useNavigate();

    const { user } = useViewer().auth;

    // Combinar datos reales con mock data
    const fullEvent = { ...event, ...mockEventData };

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'EEEE, d \'de\' MMMM \'de\' yyyy', { locale: es });
    };

    const formatTime = (dateString: string) => {
        return format(new Date(dateString), 'HH:mm a');
    };

    const getDifficultyColor = (level: string) => {
        const colors: Record<string, string> = {
            'Beginner': 'bg-green-100 text-green-800',
            'Intermediate': 'bg-yellow-100 text-yellow-800',
            'Advanced': 'bg-orange-100 text-orange-800',
            'Expert': 'bg-red-100 text-red-800'
        };
        return colors[level] || colors['Intermediate'];
    };

    const daysUntilEvent = differenceInDays(new Date(fullEvent.start_date), new Date());
    const mainCategory = fullEvent.event_categories?.[0];

    const Layout = layout === 'public' ? PublicLayout : ParticipantLayout;

    return (
        <Layout>
            <Head title={fullEvent.name} />
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                {/* Hero Section — Estructura: fondo + columna izquierda (badge) + área principal (texto, grid 8 cajas, botones) */}
                <div className="relative min-h-[44rem] overflow-hidden">
                    {/* Fondo: imagen + overlay */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src={fullEvent.image_url || fullEvent.image || '/images/events/route.png'}
                            alt={fullEvent.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/80" />
                    </div>



                    {/* Contenido del hero: columna izquierda + área principal */}
                    <div className="relative z-20 flex min-h-[40rem] px-30 pb-8 mx-auto">
                        {/* Columna izquierda: badge + imagen convocatoria (proporción tipo carta, tamaño fijo) */}
                        <div className="hidden lg:flex flex-col w-40 xl:w-140 flex-shrink-0 pt-5 gap-3">
                            <div className="flex items-center justify-between">
                                <Badge variant="secondary" className="w-fit bg-white/20 text-white border-white/30 text-sm">
                                    {fullEvent.event_type?.name}
                                </Badge>

                                <div className="w-20" />
                            </div>
                            <a
                                href="/images/events/convocatoria.png"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block flex-1 min-h-0 max-w-[12rem] xl:max-w-[90rem] max-h-[16rem] xl:max-h-[47rem] rounded-lg border-2 border-white/40 bg-white/5 shadow-lg overflow-hidden backdrop-blur-sm"
                            >
                                <img
                                    src="/images/events/convocatoria.png"
                                    alt="Convocatoria"
                                    className="w-full h-full max-w-full max-h-full object-conver object-top"
                                />
                            </a>

                            {/* Botones de acción al fondo del hero */}
                            <div className="flex justify-center gap-3 mt-auto">
                                <Button
                                    className="bg-white text-blue-600 hover:bg-gray-200 font-semibold px-6 py-3 cursor-pointer"
                                >
                                    <Heart className="w-5 h-5 mr-1" />
                                    Me Interesa
                                </Button>
                                <Button
                                    className="border-white bg-green-700 hover:bg-green-600 text-white px-6 py-3 cursor-pointer"
                                    onClick={() => window.open(`/events/${fullEvent.slug}/call-for-participation`, '_blank')}
                                >
                                    <FileText className="w-5 h-5 mr-1" />
                                    Convocatoria
                                </Button>
                                <Button
                                    className="border-white bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 cursor-pointer"
                                >
                                    <Share2 className="w-5 h-5 mr-1" />
                                    Compartir
                                </Button>
                                <Button
                                    className="border-white bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 cursor-pointer"
                                >
                                    <FileText className="w-5 h-5 mr-1" />
                                    Responsiva
                                </Button>
                            </div>
                        </div>

                        {/* Área principal: texto + grid 8 cajas + botones */}
                        <div className="flex-1 min-w-0 flex flex-col pl-0 lg:pl-6 pt-13">
                            {/* Solo texto informativo */}
                            <div className="text-white mb-6">
                                <h1 className="text-center text-3xl md:text-4xl xl:text-5xl font-bold mb-5">{fullEvent.name}</h1>
                                <p className="text-center text-lg md:text-xl text-blue-100 w-full mb-4">
                                    {fullEvent.description || 'Una aventura épica te espera en las montañas'}
                                </p>
                                <EventCountdown eventDate={fullEvent.start_date} variant="hero" />
                            </div>

                            {/* Fila 1: EventStats (4 cajas) */}
                            <div className="mb-4 flex-shrink-0 mt-8">
                                <EventStats
                                    maxParticipants={fullEvent.max_participants || 0}
                                    currentParticipants={fullEvent.current_participants || 0}
                                    daysUntilEvent={daysUntilEvent}
                                    distance={mainCategory?.distance || 0}
                                    elevation={fullEvent.elevation_gain || 0}
                                />
                            </div>
                            {/* Fila 2: Quick Info Cards (4 cajas) */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6 pt-2">
                                <Card className="text-center border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                                    <CardContent className="p-4">
                                        <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                                        <CardTitle className="text-base mb-1">Fecha</CardTitle>
                                        <p className="text-gray-600 text-sm">{formatDate(fullEvent.start_date)}</p>
                                        <p className="text-xs text-gray-500">{formatTime(fullEvent.start_date)}</p>
                                    </CardContent>
                                </Card>
                                <Card className="text-center border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                                    <CardContent className="p-4">
                                        <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                                        <CardTitle className="text-base mb-1">Ubicación</CardTitle>
                                        <p className="text-gray-600 text-sm">{fullEvent.location}</p>
                                        <p className="text-xs text-gray-500">{fullEvent.state}, {fullEvent.country}</p>
                                    </CardContent>
                                </Card>
                                <Card className="text-center border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                                    <CardContent className="p-4">
                                        <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                                        <CardTitle className="text-base mb-1">Participantes</CardTitle>
                                        <p className="text-gray-600 text-sm">Máx. {fullEvent.max_participants}</p>
                                        <p className="text-xs text-gray-500">cupos limitados</p>



                                        a


                                        <UserRound className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                                        <Venus className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                                    </CardContent>
                                </Card>
                                <Card className="text-center border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                                    <CardContent className="p-4">
                                        <Trophy className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                                        <CardTitle className="text-base mb-1">Premio</CardTitle>
                                        <p className="text-gray-600 text-sm">${fullEvent.prize_pool?.toLocaleString()}</p>
                                        <p className="text-xs text-gray-500">Bolsa de premios</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8 relative z-30">
                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Event Description */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Sobre el Evento</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-700 leading-relaxed mb-6">
                                        {fullEvent.description || 'Este evento deportivo te llevará a través de paisajes impresionantes y desafíos emocionantes. Diseñado para atletas de todos los niveles, desde principiantes hasta expertos, cada participante encontrará su propio desafío personal.'}
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center space-x-3">
                                            <Clock className="w-5 h-5 text-blue-600" />
                                            <span className="text-gray-700">Duración: 4-6 horas</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Mountain className="w-5 h-5 text-green-600" />
                                            <span className="text-gray-700">Desnivel: {fullEvent.elevation_gain}m</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Route className="w-5 h-5 text-purple-600" />
                                            <span className="text-gray-700">Terreno: {fullEvent.terrain_type}</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Shield className="w-5 h-5 text-orange-600" />
                                            <span className="text-gray-700">Nivel: {fullEvent.difficulty_level}</span>
                                        </div>
                                    </div>

                                    <Badge className={getDifficultyColor(fullEvent.difficulty_level || 'Intermediate')}>
                                        {fullEvent.difficulty_level}
                                    </Badge>
                                </CardContent>
                            </Card>

                            {/* Event Map */}
                            <EventMap
                                routeMapUrl={fullEvent.route_map_url || ''}
                                gpxFileUrl={fullEvent.gpx_file_url}
                                checkpoints={fullEvent.checkpoints}
                                location={fullEvent.location || ''}
                                coordinates={fullEvent.checkpoints?.[0]?.coordinates}
                            />

                            {/* Event Categories */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Categorías Disponibles</CardTitle>
                                    <CardDescription>
                                        Elige la categoría que mejor se adapte a tu nivel
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {fullEvent.event_categories?.map((category, index) => (
                                            <div key={category.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                                        <span className="text-blue-600 font-bold">{index + 1}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-lg">{category.name}</h4>
                                                        <p className="text-gray-600">{category.description}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-2xl font-bold text-blue-600">
                                                        {category.distance}km
                                                    </div>
                                                    <div className="text-sm text-gray-500">Distancia</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Event Gallery */}
                            <EventGallery images={fullEvent.gallery_images || []} />

                            {/* Rules */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Reglas del Evento</CardTitle>
                                    <CardDescription>
                                        Es importante que todos los participantes conozcan y respeten estas reglas
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {fullEvent.rules?.map((rule, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <span className="text-blue-600 text-sm font-bold">{index + 1}</span>
                                                </div>
                                                <p className="text-gray-700">{rule}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column - Sidebar */}
                        <div className="space-y-6">
                            {user?.registered_events.find((event: Event) => event.id === fullEvent.id) ? (
                                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white">
                                    <CardHeader className="flex justify-center items-center">
                                        <CardTitle className="text-xl flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-green-100" />
                                            ¡Ya estás registrado!
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="pt-0 text-center text-gray-100">
                                        Tu lugar está asegurado. ¡Nos vemos en la carrera!

                                        <div>
                                            Eres el participante numero #{user?.registered_events.findIndex((event: Event) => event.id === fullEvent.id) + 1}
                                        </div>
                                    </CardContent>
                                </Card>
                            ) : (
                                <>

                                    {/* Registration Card */}
                                    <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                                        <CardHeader>
                                            <CardTitle className="text-xl">¿Listo para participar?</CardTitle>
                                            <CardDescription className="text-blue-100">
                                                No te pierdas esta increíble experiencia
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="text-center">
                                                <div className="text-3xl font-bold mb-2">${fullEvent.entry_fee}</div>
                                                <div className="text-blue-100">Precio de inscripción</div>
                                            </div>

                                            <Separator className="bg-blue-400" />

                                            <div className="space-y-3 text-sm">
                                                <div className="flex justify-between">
                                                    <span>Fecha límite:</span>
                                                    <span className="font-semibold">
                                                        {jFormatDate(fullEvent.registration_deadline)}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Cupos disponibles:</span>
                                                    <span className="font-semibold">
                                                        {Math.floor((fullEvent.max_participants || 0) * 0.3)}
                                                    </span>
                                                </div>
                                            </div>

                                            <Button
                                                className="w-full bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 cursor-pointer"
                                                onClick={() => navigate(`/events/${fullEvent.slug}/register`)}
                                            >
                                                Regístrate ahora y asegura tu lugar.
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </>
                            )}
                            {/* Awards */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-xl flex items-center space-x-2">
                                        <Award className="w-5 h-5" />
                                        <span>Premios</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {fullEvent.awards?.map((award) => (
                                            <div key={award.id} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                                                <span className="text-2xl">{award.icon}</span>
                                                <div className="flex-1">
                                                    <div className="font-semibold">{award.name}</div>
                                                    <div className="text-sm text-gray-600">{award.description}</div>
                                                </div>
                                                {award.value && (
                                                    <div className="text-right">
                                                        <div className="font-bold text-yellow-600">€{award.value}</div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Kit by Organizer */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-xl">Equipamiento por el Organizador</CardTitle>
                                    <CardDescription>
                                        Asegúrate de llevar todo lo necesario por el organizador
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {fullEvent.kit_by_organizer?.map((item) => (
                                            <div key={item.id} className="flex items-center space-x-3">
                                                <Check className="w-5 h-5 text-green-600" />
                                                <div className="flex-1">
                                                    <div className="font-semibold flex items-center space-x-2">
                                                        <span>{item.name}</span>
                                                    </div>
                                                    <div className="text-sm text-gray-600">{item.description}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Kit Requirements */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-xl">Equipamiento Requerido</CardTitle>
                                    <CardDescription>
                                        Asegúrate de llevar todo lo necesario
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {fullEvent.kit_requirements?.map((item) => (
                                            <div key={item.id} className="flex items-center space-x-3">
                                                <span className="text-2xl">{item.icon}</span>
                                                <div className="flex-1">
                                                    <div className="font-semibold flex items-center space-x-2">
                                                        <span>{item.name}</span>
                                                        {item.is_mandatory && (
                                                            <Badge variant="destructive" className="text-xs">Obligatorio</Badge>
                                                        )}
                                                    </div>
                                                    <div className="text-sm text-gray-600">{item.description}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Contact Information */}
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-xl">Información de Contacto</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <Phone className="w-4 h-4 text-blue-600" />
                                            <span className="text-sm">{fullEvent.contact_info?.phone}</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Mail className="w-4 h-4 text-blue-600" />
                                            <span className="text-sm">{fullEvent.contact_info?.email}</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <Globe className="w-4 h-4 text-blue-600" />
                                            <span className="text-sm">{fullEvent.contact_info?.website}</span>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="text-center">
                                        <p className="text-sm text-gray-600 mb-3">Síguenos en redes sociales</p>
                                        <div className="flex justify-center space-x-3">
                                            {fullEvent.social_media?.facebook && (
                                                <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                                                    <Facebook className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {fullEvent.social_media?.instagram && (
                                                <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                                                    <Instagram className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {fullEvent.social_media?.twitter && (
                                                <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                                                    <Twitter className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {fullEvent.social_media?.youtube && (
                                                <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                                                    <Youtube className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Testimonials Section */}
                    <div className="mt-16">
                        <EventTestimonials testimonials={fullEvent.testimonials || []} />
                    </div>

                    {/* Sponsors Section */}
                    <div className="mt-16">
                        <Card className="border-0 shadow-lg">
                            <CardHeader className="text-center">
                                <CardTitle className="text-3xl">Patrocinadores</CardTitle>
                                <CardDescription>
                                    Gracias a nuestros patrocinadores por hacer posible este evento
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {fullEvent.sponsors?.map((sponsor) => (
                                        <div key={sponsor.id} className="text-center group">
                                            <div className="w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                                                <img
                                                    src={sponsor.logo}
                                                    alt={sponsor.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <h4 className="font-semibold text-lg mb-2">{sponsor.name}</h4>
                                            <p className="text-gray-600 text-sm mb-3">{sponsor.description}</p>
                                            {sponsor.website && (
                                                <Button variant="outline" size="sm" className="text-xs">
                                                    <ExternalLink className="w-3 h-3 mr-1" />
                                                    Visitar sitio
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
