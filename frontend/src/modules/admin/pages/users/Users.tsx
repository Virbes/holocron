// @ts-nocheck
import { withSearch } from "@/lib/search";
import { useState } from 'react';
import { useNavigate, Link } from "react-router-dom";
import { Head } from "@/components/Head";
import { AdminLayout } from '@/layouts/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Search,
    Filter,
    Download,
    UserCheck,
    Calendar,
    TrendingUp,
    Eye,
    Clock,
    Trophy,
    Users2,
} from 'lucide-react';

interface User {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    roles: Array<{ name: string }>;
    last_activity?: {
        created_at: string;
        activity_type: string;
        description: string;
    };
    last_login?: {
        created_at: string;
        activity_type: string;
    };
    event_participations: Array<{
        id: number;
        event: {
            id: number;
            name: string;
            event_date: string;
        };
        category: {
            name: string;
        };
        completion_status: string;
    }>;
}

interface Stats {
    total_users: number;
    active_users: number;
    users_with_events: number;
    new_users_this_month: number;
}

interface Props {
    users: {
        data: User[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    stats: Stats;
    roles: Record<string, string>;
    filters: {
        search?: string;
        role?: string;
        activity_status?: string;
        has_events?: string;
        sort_by?: string;
        sort_order?: string;
    };
}

export default function Users({ users, stats, roles, filters }: Props) {
    const navigate = useNavigate();
    const [search, setSearch] = useState(filters.search || '');
    const [role, setRole] = useState(filters.role || '');
    const [activityStatus, setActivityStatus] = useState(filters.activity_status || '');
    const [hasEvents, setHasEvents] = useState(filters.has_events || '');
    const [sortBy, setSortBy] = useState(filters.sort_by || 'created_at');
    const [sortOrder, setSortOrder] = useState(filters.sort_order || 'desc');

    const applyFilters = () => {
        navigate(withSearch("/admin/users", {
            search,
            role,
            activity_status: activityStatus,
            has_events: hasEvents,
            sort_by: sortBy,
            sort_order: sortOrder,
        }), { replace: true });
    };

    const clearFilters = () => {
        setSearch('');
        setRole('');
        setActivityStatus('');
        setHasEvents('');
        setSortBy('created_at');
        setSortOrder('desc');
        navigate(withSearch("/admin/users", {}), { replace: true });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getActivityStatus = (user: User) => {
        if (!user.last_activity) return { status: 'inactive', label: 'Inactivo', color: 'bg-gray-100 text-gray-800' };

        const daysSinceActivity = Math.floor((Date.now() - new Date(user.last_activity.created_at).getTime()) / (1000 * 60 * 60 * 24));

        if (daysSinceActivity <= 7) return { status: 'very_active', label: 'Muy Activo', color: 'bg-green-100 text-green-800' };
        if (daysSinceActivity <= 30) return { status: 'active', label: 'Activo', color: 'bg-blue-100 text-blue-800' };
        if (daysSinceActivity <= 90) return { status: 'moderate', label: 'Moderado', color: 'bg-yellow-100 text-yellow-800' };
        return { status: 'inactive', label: 'Inactivo', color: 'bg-gray-100 text-gray-800' };
    };

    const getEventStats = (user: User) => {
        const total = user.event_participations.length;
        const completed = user.event_participations.filter(p => p.completion_status === 'completed').length;
        const upcoming = user.event_participations.filter(p => new Date(p.event.event_date) > new Date()).length;

        return { total, completed, upcoming };
    };

    return (
        <AdminLayout>
            <Head title="Gestión de Usuarios" />

            <div className="w-11/12 mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
                        <p className="text-muted-foreground">
                            Administra y monitorea todos los usuarios del sistema deportivo
                        </p>
                    </div>
                    <Button onClick={() => navigate("/admin/users")} variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Exportar CSV
                    </Button>
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
                            <Users2 className="h-4 w-4 text-muted-foreground" />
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
                            <CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
                            <UserCheck className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.active_users}</div>
                            <p className="text-xs text-muted-foreground">
                                Actividad en los últimos 30 días
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Con Eventos</CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.users_with_events}</div>
                            <p className="text-xs text-muted-foreground">
                                Participando en carreras
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Nuevos Este Mes</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.new_users_this_month}</div>
                            <p className="text-xs text-muted-foreground">
                                Registros del mes actual
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filtros */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="w-5 h-5" />
                            Filtros y Búsqueda
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                            <div className="lg:col-span-2">
                                <Label htmlFor="search">Buscar</Label>
                                <Input
                                    id="search"
                                    placeholder="Nombre, apellido o email..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
                                />
                            </div>

                            <div>
                                <Label htmlFor="role">Rol</Label>
                                <Select value={role} onValueChange={setRole}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos los roles" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="0">Todos los roles</SelectItem>
                                        {Object.entries(roles).map(([key, value]) => (
                                            <SelectItem key={key} value={key}>
                                                {value}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label htmlFor="activity">Estado</Label>
                                <Select value={activityStatus} onValueChange={setActivityStatus}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="0">Todos</SelectItem>
                                        <SelectItem value="active">Activos</SelectItem>
                                        <SelectItem value="inactive">Inactivos</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label htmlFor="events">Eventos</Label>
                                <Select value={hasEvents} onValueChange={setHasEvents}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="0">Todos</SelectItem>
                                        <SelectItem value="yes">Con eventos</SelectItem>
                                        <SelectItem value="no">Sin eventos</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-end gap-2">
                                <Button onClick={applyFilters} className="w-full">
                                    <Search className="w-4 h-4 mr-2" />
                                    Filtrar
                                </Button>
                                <Button onClick={clearFilters} variant="outline" size="sm">
                                    Limpiar
                                </Button>
                            </div>
                        </div>

                        {/* Ordenamiento */}
                        <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                            <Label htmlFor="sort">Ordenar por:</Label>
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="w-48">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="created_at">Fecha de registro</SelectItem>
                                    <SelectItem value="last_activity">Última actividad</SelectItem>
                                    <SelectItem value="last_login">Último login</SelectItem>
                                    <SelectItem value="firstname">Nombre</SelectItem>
                                    <SelectItem value="email">Email</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select value={sortOrder} onValueChange={setSortOrder}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="desc">Descendente</SelectItem>
                                    <SelectItem value="asc">Ascendente</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Tabla de usuarios */}
                <Card>
                    <CardHeader>
                        <CardTitle>Usuarios ({users.total})</CardTitle>
                        <CardDescription>
                            Mostrando {users.data.length} de {users.total} usuarios
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left p-2">Usuario</th>
                                        <th className="text-left p-2">Roles</th>
                                        <th className="text-left p-2">Estado</th>
                                        <th className="text-left p-2">Eventos</th>
                                        <th className="text-left p-2">Última Actividad</th>
                                        <th className="text-left p-2">Último Login</th>
                                        <th className="text-left p-2">Registro</th>
                                        <th className="text-left p-2">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.data.map((user) => {
                                        const activityStatus = getActivityStatus(user);
                                        const eventStats = getEventStats(user);

                                        return (
                                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                                <td className="p-2">
                                                    <div>
                                                        <div className="font-medium">
                                                            {user.firstname} {user.lastname}
                                                        </div>
                                                        <div className="text-sm text-gray-500">{user.email}</div>
                                                        {user.email_verified_at && (
                                                            <Badge variant="secondary" className="text-xs">
                                                                Verificado
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-2">
                                                    <div className="flex flex-wrap gap-1">
                                                        {user.roles.map((role) => (
                                                            <Badge key={role.name} variant="outline">
                                                                {role.name}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="p-2">
                                                    <Badge className={activityStatus.color}>
                                                        {activityStatus.label}
                                                    </Badge>
                                                </td>
                                                <td className="p-2">
                                                    <div className="text-sm">
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            Total: {eventStats.total}
                                                        </div>
                                                        <div className="flex items-center gap-1 text-green-600">
                                                            <Trophy className="w-3 h-3" />
                                                            Completados: {eventStats.completed}
                                                        </div>
                                                        <div className="flex items-center gap-1 text-blue-600">
                                                            <Clock className="w-3 h-3" />
                                                            Próximos: {eventStats.upcoming}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-2 text-sm">
                                                    {user.last_activity ? (
                                                        <div>
                                                            <div>{formatDate(user.last_activity.created_at)}</div>
                                                            <div className="text-gray-500 text-xs">
                                                                {user.last_activity.description}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400">Nunca</span>
                                                    )}
                                                </td>
                                                <td className="p-2 text-sm">
                                                    {user.last_login ? (
                                                        formatDate(user.last_login.created_at)
                                                    ) : (
                                                        <span className="text-gray-400">Nunca</span>
                                                    )}
                                                </td>
                                                <td className="p-2 text-sm">
                                                    {formatDate(user.created_at)}
                                                </td>
                                                <td className="p-2">
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        variant="outline"
                                                    >
                                                        <Link to={`/admin/users/${user.id}`}>
                                                            <Eye className="w-4 h-4 mr-2" />
                                                            Ver
                                                        </Link>
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {users.last_page > 1 && (
                            <div className="flex items-center justify-between mt-4 pt-4 border-t">
                                <div className="text-sm text-gray-500">
                                    Mostrando {((users.current_page - 1) * users.per_page) + 1} a{' '}
                                    {Math.min(users.current_page * users.per_page, users.total)} de {users.total} resultados
                                </div>
                                <div className="flex gap-2">
                                    {users.current_page > 1 && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => navigate(withSearch("/admin/users", { page: users.current_page - 1, ...filters }), { replace: true })}
                                        >
                                            Anterior
                                        </Button>
                                    )}
                                    {users.current_page < users.last_page && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => navigate(withSearch("/admin/users", { page: users.current_page + 1, ...filters }), { replace: true })}
                                        >
                                            Siguiente
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}