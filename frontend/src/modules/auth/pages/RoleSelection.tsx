// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { Head } from "@/components/Head";
import { useFields } from "@/hooks/useFields";
import { useViewer } from "@/viewer";
import { type FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Crown, Users, User } from 'lucide-react';

interface User {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
}

interface Props {
    user: User;
    roles: string[];
}

const roleConfig = {
    superadmin: {
        name: 'Superadmin',
        description: 'Acceso completo al sistema y administración',
        icon: Crown,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200',
    },
    organizer: {
        name: 'Organizador',
        description: 'Crear y gestionar eventos deportivos',
        icon: Users,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
    },
    participant: {
        name: 'Participante',
        description: 'Registrarse en eventos y ver información',
        icon: User,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
    },
};

const homes = {
    superadmin: '/admin/home',
    organizer: '/organizer/home',
    participant: '/participant/home',
} as const;

export default function RoleSelection({ user, roles }: Props) {
    const navigate = useNavigate();
    const { switchRole } = useViewer();
    const { data, setData, processing, errors } = useFields({
        role: roles[0] || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const role = data.role;
        if (role !== 'superadmin' && role !== 'organizer' && role !== 'participant') return;
        switchRole(role);
        navigate(homes[role]);
    };

    return (
        <>
            <Head title="Seleccionar Rol" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
                <div className="w-full max-w-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            ¡Bienvenido, {user.firstname}!
                        </h1>
                        <p className="text-gray-600">
                            Tienes acceso a múltiples roles. Selecciona con cuál deseas iniciar sesión.
                        </p>
                    </div>

                    <Card className="shadow-xl">
                        <CardHeader>
                            <CardTitle>Selecciona tu rol</CardTitle>
                            <CardDescription>
                                Puedes cambiar de rol en cualquier momento desde tu dashboard.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-6">
                                <RadioGroup
                                    value={data.role}
                                    onValueChange={(value) => setData('role', value)}
                                    className="space-y-4"
                                >
                                    {roles.map((role) => {
                                        const config = roleConfig[role as keyof typeof roleConfig];
                                        if (!config) return null;

                                        const Icon = config.icon;

                                        return (
                                            <div key={role} className="flex items-center space-x-2">
                                                <RadioGroupItem value={role} id={role} />
                                                <Label 
                                                    htmlFor={role} 
                                                    className="flex-1 cursor-pointer"
                                                >
                                                    <Card className={`p-4 transition-all hover:shadow-md ${
                                                        data.role === role 
                                                            ? `${config.bgColor} ${config.borderColor} border-2` 
                                                            : 'hover:bg-gray-50'
                                                    }`}>
                                                        <div className="flex items-center space-x-4">
                                                            <div className={`p-3 rounded-full ${config.bgColor}`}>
                                                                <Icon className={`h-6 w-6 ${config.color}`} />
                                                            </div>
                                                            <div className="flex-1">
                                                                <h3 className="text-lg font-semibold text-gray-900">
                                                                    {config.name}
                                                                </h3>
                                                                <p className="text-sm text-gray-600">
                                                                    {config.description}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                </Label>
                                            </div>
                                        );
                                    })}
                                </RadioGroup>

                                {errors.role && (
                                    <div className="text-sm text-red-600 mt-2">
                                        {errors.role}
                                    </div>
                                )}

                                <div className="flex justify-between items-center pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => window.history.back()}
                                    >
                                        Volver
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={processing || !data.role}
                                        className="min-w-[120px]"
                                    >
                                        {processing ? 'Cargando...' : 'Continuar'}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-500">
                            ¿Problemas con tu cuenta?{' '}
                            <a href="mailto:support@holocron.com" className="text-blue-600 hover:underline">
                                Contacta soporte
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
