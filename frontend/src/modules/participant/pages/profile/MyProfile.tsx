// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { Head } from "@/components/Head";
import { useViewer } from "@/viewer";
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    Trophy,
    MapPin,
    Calendar,
    Target,
    TrendingUp,
    Award,
    Star,
    Zap,
    Heart,
    Activity,
    Flag,
    Route,
    Timer,
    Settings2
} from 'lucide-react';

import { OrganizerLayout } from '@/layouts/organizer/OrganizerLayout';
import type { SharedData } from '@/types';
import { Avatarx } from '@/components/app/ui';
import { Button } from '@/components/ui/button';

// Mock data para el perfil deportivo
const mockProfileData = {
    stats: {
        totalRaces: 47,
        totalDistance: 1250,
        personalBests: {
            '5K': '18:45',
            '10K': '39:12',
            'Half Marathon': '1:28:30',
            'Marathon': '3:15:45'
        },
        achievements: 23,
        currentStreak: 156
    },
    recentRaces: [
        {
            id: 1,
            name: 'Maratón de Madrid 2024',
            date: '2024-03-15',
            distance: '42.2 km',
            time: '3:15:45',
            position: 45,
            totalParticipants: 25000,
            category: 'M30-34',
            categoryPosition: 8,
            medal: 'gold',
            highlights: ['Nuevo récord personal', 'Top 50 general', 'Top 10 categoría']
        },
        {
            id: 2,
            name: 'Media Maratón de Barcelona',
            date: '2024-02-10',
            distance: '21.1 km',
            time: '1:28:30',
            position: 23,
            totalParticipants: 15000,
            category: 'M30-34',
            distancePosition: 3,
            medal: 'silver',
            highlights: ['Pódium categoría', 'Mejor tiempo del año']
        },
        {
            id: 3,
            name: '10K Nocturno de Valencia',
            date: '2024-01-20',
            distance: '10 km',
            time: '39:12',
            position: 12,
            totalParticipants: 8000,
            category: 'M30-34',
            distancePosition: 2,
            medal: 'bronze',
            highlights: ['Segundo lugar categoría', 'Mejor tiempo personal']
        }
    ],
    upcomingRaces: [
        {
            id: 1,
            name: 'Maratón de Sevilla',
            date: '2024-05-12',
            distance: '42.2 km',
            goal: 'Subir 3:10:00',
            training: 'Semana 8 de 16'
        },
        {
            id: 2,
            name: 'Trail Running Sierra de Guadarrama',
            date: '2024-06-08',
            distance: '25 km',
            goal: 'Completar en menos de 2:30:00',
            training: 'Semana 4 de 12'
        }
    ],
    achievements: [
        { id: 1, title: 'Maratoniano de Oro', description: 'Completar 10 maratones', icon: Trophy, color: 'from-yellow-400 to-yellow-600' },
        { id: 2, title: 'Velocista', description: '5K en menos de 19 minutos', icon: Zap, color: 'from-blue-400 to-blue-600' },
        { id: 3, title: 'Resistencia', description: '1000 km en un año', icon: Heart, color: 'from-red-400 to-red-600' },
        { id: 4, title: 'Consistencia', description: '150 días consecutivos', icon: Activity, color: 'from-green-400 to-green-600' }
    ],
    trainingProgress: {
        weeklyDistance: 65,
        weeklyGoal: 80,
        monthlyDistance: 280,
        monthlyGoal: 320,
        yearToDate: 1250,
        yearGoal: 2000
    }
};

export default function MyProfile() {
    const navigate = useNavigate();

    const { auth } = useViewer();

    if (!auth.user) {
        return null;
    }

    const getMedalColor = (medal: string) => {
        switch (medal) {
            case 'gold': return 'text-yellow-500';
            case 'silver': return 'text-gray-400';
            case 'bronze': return 'text-amber-600';
            default: return 'text-gray-400';
        }
    };

    return (
        <OrganizerLayout>
            <Head title="Mi Perfil" />

            <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
                {/* Hero Section con Header Integrado */}
                <div className="relative overflow-hidden">
                    {/* Fondo con gradiente y patrón sutil */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-slate-100/50 to-blue-800/5"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>

                    <div className="relative w-10/12 mx-auto px-4 py-12">
                        <div className="flex flex-col lg:flex-row items-start gap-8">
                            {/* Avatar y Info Principal */}
                            <div className="flex-shrink-0">
                                <div className="relative">
                                    <Avatarx
                                        className="rounded-full w-44 h-44 shadow-xl border-2 border-gray-50"
                                        src={auth.user.photo_url || ''}
                                        alt={auth.user.firstname}
                                        fallback={auth.user.fullname || 'H'}
                                    />
                                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-400 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                                        Activo
                                    </div>
                                </div>
                            </div>

                            {/* Información del Usuario */}
                            <div className="flex-1 space-y-6">
                                <div>

                                    <div className="flex justify-between items-center gap-2">
                                        <h1 className="text-4xl font-bold text-slate-800 mb-2">
                                            {auth.user.firstname} {auth.user.lastname}
                                        </h1>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => navigate("/profile/edit")}
                                            className="cursor-pointer"
                                        >
                                            <Settings2 className="w-4 h-4" />
                                            Editar perfil
                                        </Button>
                                    </div>

                                    <p className="text-slate-600 text-xl mb-4">@{auth.user.username}</p>
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="secondary" className="bg-blue-100/80 text-blue-800 border-blue-200">
                                            <MapPin className="w-4 h-4 mr-2" />
                                            {auth.user.city}, {auth.user.country}
                                        </Badge>
                                        <Badge variant="secondary" className="bg-green-100/80 text-green-800 border-green-200">
                                            <Activity className="w-4 h-4 mr-2" />
                                            {mockProfileData.stats.currentStreak} días activo
                                        </Badge>
                                    </div>
                                </div>

                                {/* Stats Integrados */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    <div className="text-center p-4 bg-white/60 rounded-xl border border-slate-200/50 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-blue-600 mb-1">{mockProfileData.stats.totalRaces}</div>
                                        <div className="text-slate-600 text-sm">Carreras</div>
                                    </div>
                                    <div className="text-center p-4 bg-white/60 rounded-xl border border-slate-200/50 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-green-600 mb-1">{mockProfileData.stats.totalDistance}</div>
                                        <div className="text-slate-600 text-sm">km totales</div>
                                    </div>
                                    <div className="text-center p-4 bg-white/60 rounded-xl border border-slate-200/50 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-purple-600 mb-1">{mockProfileData.stats.achievements}</div>
                                        <div className="text-slate-600 text-sm">Logros</div>
                                    </div>
                                    <div className="text-center p-4 bg-white/60 rounded-xl border border-slate-200/50 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-orange-600 mb-1">{mockProfileData.stats.personalBests.Marathon}</div>
                                        <div className="text-slate-600 text-sm">Mejor maratón</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-10/12 mx-auto px-4 pb-12 mt-6">
                    {/* Sección de Progreso Integrada */}
                    <div className="mb-12 p-8 bg-gradient-to-r from-slate-50/80 to-blue-50/80 rounded-2xl border border-slate-200/30 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg">
                                <TrendingUp className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800">Progreso de Entrenamiento</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-slate-700">Semanal</span>
                                    <span className="text-blue-600">{mockProfileData.trainingProgress.weeklyDistance} / {mockProfileData.trainingProgress.weeklyGoal} km</span>
                                </div>
                                <Progress
                                    value={(mockProfileData.trainingProgress.weeklyDistance / mockProfileData.trainingProgress.weeklyGoal) * 100}
                                    className="h-3 bg-slate-200"
                                />
                                <div className="text-xs text-slate-500">Meta semanal</div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-slate-700">Mensual</span>
                                    <span className="text-green-600">{mockProfileData.trainingProgress.monthlyDistance} / {mockProfileData.trainingProgress.monthlyGoal} km</span>
                                </div>
                                <Progress
                                    value={(mockProfileData.trainingProgress.monthlyDistance / mockProfileData.trainingProgress.monthlyGoal) * 100}
                                    className="h-3 bg-slate-200"
                                />
                                <div className="text-xs text-slate-500">Meta mensual</div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-slate-700">Año</span>
                                    <span className="text-purple-600">{mockProfileData.trainingProgress.yearToDate} / {mockProfileData.trainingProgress.yearGoal} km</span>
                                </div>
                                <Progress
                                    value={(mockProfileData.trainingProgress.yearToDate / mockProfileData.trainingProgress.yearGoal) * 100}
                                    className="h-3 bg-slate-200"
                                />
                                <div className="text-xs text-slate-500">Meta anual</div>
                            </div>
                        </div>
                    </div>

                    {/* Sección de Carreras Recientes con Diseño Fluido */}
                    <div className="mb-12">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg">
                                <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800">Carreras Recientes</h2>
                        </div>

                        <div className="space-y-4">
                            {mockProfileData.recentRaces.map((race) => (
                                <div key={race.id} className="group relative overflow-hidden bg-gradient-to-r from-white/80 to-slate-50/80 rounded-xl border border-slate-200/50 p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">

                                    <div className="flex flex-col lg:flex-row gap-6">
                                        <div className="flex-1">
                                            <div className="flex items-start gap-4 mb-4">
                                                <h3 className="text-xl font-bold text-slate-800">{race.name}</h3>
                                                <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-200">
                                                    {race.distance}
                                                </Badge>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Calendar className="w-4 h-4 text-blue-500" />
                                                    <span>{new Date(race.date).toLocaleDateString('es-ES')}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Timer className="w-4 h-4 text-green-500" />
                                                    <span>{race.time}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Target className="w-4 h-4 text-purple-500" />
                                                    <span>Pos {race.position}/{race.totalParticipants}</span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                {race.highlights.map((highlight, idx) => (
                                                    <Badge key={idx} variant="secondary" className="text-xs bg-blue-100/80 text-blue-800 border-blue-200">
                                                        {highlight}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center gap-3 text-center">
                                            <div className={`text-4xl ${getMedalColor(race.medal)}`}>
                                                {race.medal === 'gold' && '🥇'}
                                                {race.medal === 'silver' && '🥈'}
                                                {race.medal === 'bronze' && '🥉'}
                                            </div>
                                            <div className="text-sm text-slate-600 bg-white/60 px-3 py-1 rounded-full">
                                                {race.distancePosition}º en {race.distance}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sección de Próximas Carreras */}
                    <div className="mb-12">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg">
                                <Route className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800">Próximas Carreras</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {mockProfileData.upcomingRaces.map((race) => (
                                <div key={race.id} className="relative overflow-hidden bg-gradient-to-br from-white/80 to-amber-50/80 rounded-xl border border-amber-200/50 p-6 hover:shadow-lg transition-all duration-300">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/10 to-orange-400/10 rounded-full -translate-y-16 translate-x-16"></div>

                                    <div className="relative z-10">
                                        <h3 className="text-xl font-bold text-slate-800 mb-3">{race.name}</h3>

                                        <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
                                            <span className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-amber-500" />
                                                {new Date(race.date).toLocaleDateString('es-ES')}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <Flag className="w-4 h-4 text-orange-500" />
                                                {race.distance}
                                            </span>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-medium text-slate-700">Objetivo:</span>
                                                <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
                                                    {race.goal}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-medium text-slate-700">Entrenamiento:</span>
                                                <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">
                                                    {race.training}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sección de Logros y Récords Integrada */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Logros */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-gradient-to-r from-rose-500 to-pink-600 rounded-lg">
                                    <Award className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">Logros Destacados</h2>
                            </div>

                            <div className="space-y-4">
                                {mockProfileData.achievements.map((achievement) => (
                                    <div key={achievement.id} className="group relative overflow-hidden bg-gradient-to-r from-white/80 to-rose-50/80 rounded-xl border border-rose-200/50 p-5 hover:shadow-lg transition-all duration-300">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-r ${achievement.color} text-white shadow-lg`}>
                                                <achievement.icon className="w-6 h-6" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-800 text-lg">{achievement.title}</h4>
                                                <p className="text-slate-600">{achievement.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Récords Personales */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg">
                                    <Star className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-800">Récords Personales</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(mockProfileData.stats.personalBests).map(([distance, time]) => (
                                    <div key={distance} className="group relative overflow-hidden bg-gradient-to-br from-white/80 to-violet-50/80 rounded-xl border border-violet-200/50 p-5 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                                        <div className="text-3xl font-bold text-violet-600 mb-2">{time}</div>
                                        <div className="text-sm text-slate-600 font-medium">{distance}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </OrganizerLayout>
    );
}