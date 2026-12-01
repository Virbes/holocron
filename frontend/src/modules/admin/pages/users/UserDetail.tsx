// @ts-nocheck
import { Link } from "react-router-dom";
import { Head } from "@/components/Head";
import { AdminLayout } from '@/layouts/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    ArrowLeft,
    Users,
    Calendar,
    Trophy,
    Activity,
    Clock,
    Award,
    TrendingUp,
    User,
    Mail,
    Phone,
} from 'lucide-react';

interface User {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    phone?: string;
    email_verified_at: string | null;
    created_at: string;
    roles: Array<{ name: string }>;
    activities: Array<{
        id: number;
        activity_type: string;
        description: string;
        ip_address: string;
        user_agent: string;
        created_at: string;
    }>;
    event_participations: Array<{
        id: number;
        event: {
            id: number;
            name: string;
            event_date: string;
            event_type: {
                name: string;
            };
        };
        category: {
            name: string;
            distance: number;
        };
        completion_status: string;
        registration_date: string;
    }>;
}

interface UserStats {
    total_events: number;
    completed_events: number;
    total_activities: number;
    last_activity?: {
        created_at: string;
        activity_type: string;
        description: string;
    };
    last_login?: {
        created_at: string;
        activity_type: string;
    };
}

interface Props {
    user: User;
    userStats: UserStats;
    upcomingEvents: any[];
    completedEvents: any[];
    recentActivity: any[];
    activityChart: {
        labels: string[];
        data: number[];
    };
}

export default function UserDetail({ user, userStats, upcomingEvents, completedEvents, recentActivity, activityChart }: Props) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'login': return <Users className="w-4 h-4" />;
            case 'event_registration': return <Calendar className="w-4 h-4" />;
            case 'profile_update': return <User className="w-4 h-4" />;
            default: return <Activity className="w-4 h-4" />;
        }
    };

    const getActivityColor = (type: string) => {
        switch (type) {
            case 'login': return 'bg-green-100 text-green-800';
            case 'event_registration': return 'bg-blue-100 text-blue-800';
            case 'profile_update': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getCompletionStatus = (status: string) => {
        switch (status) {
            case 'completed': return { label: 'Completado', color: 'bg-green-100 text-green-800' };
            case 'registered': return { label: 'Registrado', color: 'bg-blue-100 text-blue-800' };
            case 'cancelled': return { label: 'Cancelado', color: 'bg-red-100 text-red-800' };
            default: return { label: status, color: 'bg-gray-100 text-gray-800' };
        }
    };

    return (
        <AdminLayout>
            <Head title={`Usuario: ${user.firstname} ${user.lastname}`} />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button asChild variant="outline" size="sm">
                            <Link to={"/admin/users"}>
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Volver
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                {user.firstname} {user.lastname}
                            </h1>
                            <p className="text-muted-foreground">
                                Detalles completos del usuario
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {user.roles.map((role) => (
                            <Badge key={role.name} variant="secondary">
                                {role.name}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Información básica */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="w-5 h-5" />
                                Información Personal
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-500" />
                                <span>{user.email}</span>
                                {user.email_verified_at && (
                                    <Badge variant="secondary" className="text-xs">
                                        Verificado
                                    </Badge>
                                )}
                            </div>
                            {user.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-gray-500" />
                                    <span>{user.phone}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-500" />
                                <span>Registrado: {formatDate(user.created_at)}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Trophy className="w-5 h-5" />
                                Estadísticas
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span>Total Eventos:</span>
                                <Badge variant="outline">{userStats.total_events}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Completados:</span>
                                <Badge variant="outline" className="bg-green-100 text-green-800">
                                    {userStats.completed_events}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Total Actividades:</span>
                                <Badge variant="outline">{userStats.total_activities}</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="w-5 h-5" />
                                Última Actividad
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {userStats.last_activity ? (
                                <>
                                    <div className="text-sm">
                                        {formatDate(userStats.last_activity.created_at)}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {userStats.last_activity.description}
                                    </div>
                                </>
                            ) : (
                                <span className="text-gray-400">Sin actividad</span>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs principales */}
                <Tabs defaultValue="events" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="events">Eventos</TabsTrigger>
                        <TabsTrigger value="activity">Actividad</TabsTrigger>
                        <TabsTrigger value="chart">Gráfico de Actividad</TabsTrigger>
                    </TabsList>

                    <TabsContent value="events" className="space-y-4">
                        {/* Eventos próximos */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="w-5 h-5" />
                                    Eventos Próximos ({upcomingEvents.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {upcomingEvents.length > 0 ? (
                                    <div className="space-y-3">
                                        {upcomingEvents.map((participation) => (
                                            <div key={participation.id} className="flex items-center justify-between p-3 border rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <Calendar className="w-5 h-5 text-blue-600" />
                                                    <div>
                                                        <div className="font-medium">{participation.event.name}</div>
                                                        <div className="text-sm text-gray-500">
                                                            {participation.event.event_type.name} • {participation.distance.name}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm font-medium">
                                                        {formatDate(participation.event.event_date)}
                                                    </div>
                                                    <Badge variant="outline">
                                                        {participation.distance.distance} km
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-4">
                                        No hay eventos próximos
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        {/* Eventos completados */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Trophy className="w-5 h-5" />
                                    Eventos Completados ({completedEvents.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {completedEvents.length > 0 ? (
                                    <div className="space-y-3">
                                        {completedEvents.map((participation) => (
                                            <div key={participation.id} className="flex items-center justify-between p-3 border rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <Award className="w-5 h-5 text-green-600" />
                                                    <div>
                                                        <div className="font-medium">{participation.event.name}</div>
                                                        <div className="text-sm text-gray-500">
                                                            {participation.event.event_type.name} • {participation.distance.name}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm text-gray-500">
                                                        {formatDate(participation.event.event_date)}
                                                    </div>
                                                    <Badge className="bg-green-100 text-green-800">
                                                        Completado
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-4">
                                        No hay eventos completados
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="activity" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Activity className="w-5 h-5" />
                                    Actividad Reciente
                                </CardTitle>
                                <CardDescription>
                                    Últimas 50 actividades del usuario
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {recentActivity.map((activity) => (
                                        <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                                            <div className={`p-2 rounded-full ${getActivityColor(activity.activity_type)}`}>
                                                {getActivityIcon(activity.activity_type)}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <div className="font-medium">{activity.description}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {formatDate(activity.created_at)}
                                                    </div>
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">
                                                    IP: {activity.ip_address}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="chart" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5" />
                                    Gráfico de Actividad (Últimos 30 días)
                                </CardTitle>
                                <CardDescription>
                                    Actividad diaria del usuario
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-64 flex items-end justify-between gap-1">
                                    {activityChart.data.map((value, index) => (
                                        <div key={index} className="flex-1 flex flex-col items-center">
                                            <div
                                                className="w-full bg-blue-500 rounded-t"
                                                style={{
                                                    height: `${Math.max(value * 10, 4)}px`,
                                                    minHeight: '4px'
                                                }}
                                            ></div>
                                            <div className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-left">
                                                {activityChart.labels[index]}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="text-center mt-4 text-sm text-gray-500">
                                    Actividades por día
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AdminLayout>
    );
}
