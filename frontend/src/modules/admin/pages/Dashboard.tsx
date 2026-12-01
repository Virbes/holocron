// @ts-nocheck
import { Head } from "@/components/Head";
import { AdminLayout } from '@/layouts/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, Crown, Clock } from 'lucide-react';

interface Stats {
    total_users: number;
    total_events: number;
    total_roles: number;
    recent_users: Array<{
        id: number;
        firstname: string;
        lastname: string;
        email: string;
        created_at: string;
    }>;
    recent_events: Array<{
        id: number;
        name: string;
        start_date: string;
        event_type: { name: string };
    }>;
}

interface Props {
    stats: Stats;
}

export default function AdminDashboard({ stats }: Props) {
    return (
        <AdminLayout>
            <Head title="Dashboard Admin" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.total_users}</div>
                                <p className="text-xs text-muted-foreground">
                                    Usuarios registrados en el sistema
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Eventos</CardTitle>
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.total_events}</div>
                                <p className="text-xs text-muted-foreground">
                                    Eventos creados en la plataforma
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Roles del Sistema</CardTitle>
                                <Crown className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stats.total_roles}</div>
                                <p className="text-xs text-muted-foreground">
                                    Roles y permisos configurados
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Recent Activity */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Usuarios Recientes</CardTitle>
                                <CardDescription>
                                    Últimos usuarios registrados en el sistema
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {stats.recent_users.map((user) => (
                                        <div key={user.id} className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {user.firstname} {user.lastname}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {user.email}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Clock className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(user.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Eventos Recientes</CardTitle>
                                <CardDescription>
                                    Últimos eventos creados en la plataforma
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {stats.recent_events.map((event) => (
                                        <div key={event.id} className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium">{event.name}</p>
                                                <Badge variant="secondary" className="text-xs">
                                                    {event.event_type.name}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs text-muted-foreground">
                                                    {new Date(event.start_date).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Acciones Rápidas</CardTitle>
                            <CardDescription>
                                Herramientas de administración más utilizadas
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <a
                                    href={"/admin/users"}
                                    className="p-4 border rounded-lg hover:bg-gray-50 text-center transition-colors"
                                >
                                    <Users className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                                    <p className="text-sm font-medium">Gestionar Usuarios</p>
                                </a>
                                <a
                                    href={"/admin/events"}
                                    className="p-4 border rounded-lg hover:bg-gray-50 text-center transition-colors"
                                >
                                    <Calendar className="h-6 w-6 mx-auto mb-2 text-green-600" />
                                    <p className="text-sm font-medium">Gestionar Eventos</p>
                                </a>
                                <a
                                    href={"/admin/home"}
                                    className="p-4 border rounded-lg hover:bg-gray-50 text-center transition-colors"
                                >
                                    <Crown className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                                    <p className="text-sm font-medium">Roles y Permisos</p>
                                </a>
                                <div className="p-4 border rounded-lg bg-gray-50 text-center opacity-50">
                                    <div className="h-6 w-6 mx-auto mb-2 bg-gray-300 rounded"></div>
                                    <p className="text-sm font-medium text-gray-500">Próximamente</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
