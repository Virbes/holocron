// @ts-nocheck
import { Head } from "@/components/Head";
import { useFields } from "@/hooks/useFields";
import { useState, useEffect } from 'react';
import PublicLayout from '@/layouts/public/PublicLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Trophy, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

import type { Event, User } from '@/types';

interface Props {
    event: Event;
    user: User;
    errors?: Record<string, string>;
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function Register({ event, user, flash }: Props) {
    const [selectedDistance, setSelectedDistance] = useState<string>('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [acceptWaiver, setAcceptWaiver] = useState(false);
    const { success, error } = useToast();

    const { data, setData, post, processing, errors } = useFields({
        distance_id: '',
        emergency_contact: '',
        emergency_phone: '',
        medical_conditions: '',
        dietary_restrictions: '',
        shirt_size: '',
        accept_terms: false as boolean,
        accept_waiver: false as boolean,
    });

    // Mostrar notificaciones de flash messages
    useEffect(() => {
        if (flash?.success) {
            success('¡Registro exitoso!', flash.success);
        }
        if (flash?.error) {
            error('Error en el registro', flash.error);
        }
    }, [flash, success, error]);

    // Mostrar errores de validación
    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.values(errors).forEach((errorMessage) => {
                error('Error de validación', errorMessage);
            });
        }
    }, [errors, error]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!acceptTerms || !acceptWaiver) {
            error('Términos requeridos', 'Debes aceptar los términos y condiciones para continuar');
            return;
        }

        if (!selectedDistance) {
            error('Distancia requerida', 'Debes seleccionar una distancia para participar');
            return;
        }

        post(`/events/${event.slug}/register`);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <PublicLayout>
            <Head title={`Registro - ${event.name}`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
                {/* Header con imagen de fondo */}
                <div className="relative h-64 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    <div className="relative z-10 h-full flex items-center justify-center">
                        <div className="text-center text-white">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                                {event.name}
                            </h1>
                            <p className="text-xl md:text-2xl font-light drop-shadow-md">
                                ¡Únete a la aventura!
                            </p>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8 -mt-16 relative z-20">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Formulario de registro */}
                        <div className="lg:col-span-2">
                            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                                <CardHeader className="text-center pb-6">
                                    <CardTitle className="text-3xl font-bold text-gray-800">
                                        Formulario de Registro
                                    </CardTitle>
                                    <CardDescription className="text-lg text-gray-600">
                                        Completa tus datos para participar en esta emocionante carrera
                                    </CardDescription>
                                </CardHeader>
                                
                                <CardContent className="space-y-6">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Información del participante */}
                                        <div className="space-y-4">
                                            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                                                <Users className="w-5 h-5 text-blue-600" />
                                                Información del Participante
                                            </h3>
                                            
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="participant_name">Nombre Completo</Label>
                                                    <Input
                                                        id="participant_name"
                                                        value={`${user.firstname} ${user.lastname}`}
                                                        disabled
                                                        className="bg-gray-50"
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="participant_email">Email</Label>
                                                    <Input
                                                        id="participant_email"
                                                        value={user.email}
                                                        disabled
                                                        className="bg-gray-50"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <Separator />

                                        {/* Selección de distancia */}
                                        <div className="space-y-4">
                                            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                                                <Trophy className="w-5 h-5 text-yellow-600" />
                                                Selecciona tu Distancia
                                            </h3>
                                            
                                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {event.event_distances?.map((distance) => (
                                                    <div
                                                        key={distance.id}
                                                        className={`relative cursor-pointer transition-all duration-200 ${
                                                            selectedDistance === distance.id.toString()
                                                                ? 'ring-2 ring-blue-500 ring-offset-2'
                                                                : 'hover:shadow-md'
                                                        }`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            id={`distance_${distance.id}`}
                                                            name="distance_id"
                                                            value={distance.id}
                                                            className="sr-only"
                                                            onChange={(e) => {
                                                                setSelectedDistance(e.target.value);
                                                                setData('distance_id', e.target.value);
                                                            }}
                                                        />
                                                        <label
                                                            htmlFor={`distance_${distance.id}`}
                                                            className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                                                selectedDistance === distance.id.toString()
                                                                    ? 'border-blue-500 bg-blue-50'
                                                                    : 'border-gray-200 hover:border-gray-300'
                                                            }`}
                                                        >
                                                            <div className="text-center">
                                                                <div className="text-2xl font-bold text-gray-800 mb-2">
                                                                    {distance.distance ? `${distance.distance} km` : distance.name}
                                                                </div>
                                                                {distance.description && (
                                                                    <p className="text-sm text-gray-600">
                                                                        {distance.description}
                                                                    </p>
                                                                )}
                                                                {distance.age_group && (
                                                                    <Badge variant="secondary" className="mt-2">
                                                                        {distance.age_group}
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.distance_id && (
                                                <div className="flex items-center gap-2 text-red-500 text-sm">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {errors.distance_id}
                                                </div>
                                            )}
                                        </div>

                                        <Separator />

                                        {/* Información adicional */}
                                        <div className="space-y-4">
                                            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                                                <Shield className="w-5 h-5 text-green-600" />
                                                Información Adicional
                                            </h3>
                                            
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="emergency_contact">Contacto de Emergencia</Label>
                                                    <Input
                                                        id="emergency_contact"
                                                        value={data.emergency_contact}
                                                        onChange={(e) => setData('emergency_contact', e.target.value)}
                                                        placeholder="Nombre del contacto"
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="emergency_phone">Teléfono de Emergencia</Label>
                                                    <Input
                                                        id="emergency_phone"
                                                        value={data.emergency_phone}
                                                        onChange={(e) => setData('emergency_phone', e.target.value)}
                                                        placeholder="+1234567890"
                                                    />
                                                </div>
                                            </div>
                                            
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="medical_conditions">Condiciones Médicas</Label>
                                                    <Input
                                                        id="medical_conditions"
                                                        value={data.medical_conditions}
                                                        onChange={(e) => setData('medical_conditions', e.target.value)}
                                                        placeholder="Alergias, lesiones, etc."
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="shirt_size">Talla de Camiseta</Label>
                                                    <Select
                                                        value={data.shirt_size}
                                                        onValueChange={(value) => setData('shirt_size', value)}
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Selecciona talla" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="XS">XS</SelectItem>
                                                            <SelectItem value="S">S</SelectItem>
                                                            <SelectItem value="M">M</SelectItem>
                                                            <SelectItem value="L">L</SelectItem>
                                                            <SelectItem value="XL">XL</SelectItem>
                                                            <SelectItem value="XXL">XXL</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>
                                            
                                            <div>
                                                <Label htmlFor="dietary_restrictions">Restricciones Alimentarias</Label>
                                                <Input
                                                    id="dietary_restrictions"
                                                    value={data.dietary_restrictions}
                                                    onChange={(e) => setData('dietary_restrictions', e.target.value)}
                                                    placeholder="Vegetariano, sin gluten, etc."
                                                />
                                            </div>
                                        </div>

                                        <Separator />

                                        {/* Términos y condiciones */}
                                        <div className="space-y-4">
                                            <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                                                <CheckCircle className="w-5 h-5 text-blue-600" />
                                                Términos y Condiciones
                                            </h3>
                                            
                                            <div className="space-y-3">
                                                <div className="flex items-start space-x-3">
                                                    <Checkbox
                                                        id="accept_terms"
                                                        checked={acceptTerms}
                                                        onCheckedChange={(checked) => {
                                                            setAcceptTerms(checked === true);
                                                            setData('accept_terms', checked === true);
                                                        }}
                                                    />
                                                    <div className="grid gap-1.5 leading-none">
                                                        <Label htmlFor="accept_terms" className="text-sm">
                                                            Acepto los{' '}
                                                            <a href="/terms-and-conditions" className="text-blue-600 hover:underline">
                                                                términos y condiciones
                                                            </a>{' '}
                                                            del evento
                                                        </Label>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex items-start space-x-3">
                                                    <Checkbox
                                                        id="accept_waiver"
                                                        checked={acceptWaiver}
                                                        onCheckedChange={(checked) => {
                                                            setAcceptWaiver(checked === true);
                                                            setData('accept_waiver', checked === true);
                                                        }}
                                                    />
                                                    <div className="grid gap-1.5 leading-none">
                                                        <Label htmlFor="accept_waiver" className="text-sm">
                                                            Acepto la{' '}
                                                            <a href="#" className="text-blue-600 hover:underline">
                                                                renuncia de responsabilidad
                                                            </a>{' '}
                                                            y confirmo que participo bajo mi propia responsabilidad
                                                        </Label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Botón de envío */}
                                        <div className="pt-4">
                                            <Button
                                                type="submit"
                                                disabled={processing || !acceptTerms || !acceptWaiver || !selectedDistance}
                                                className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                                            >
                                                {processing ? 'Procesando...' : '¡Registrarme en la Carrera!'}
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar con información del evento */}
                        <div className="space-y-6">
                            {/* Resumen del evento */}
                            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-800">
                                        Resumen del Evento
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3 text-gray-700">
                                        <Calendar className="w-5 h-5 text-blue-600" />
                                        <div>
                                            <p className="font-medium">Fecha y Hora</p>
                                            <p className="text-sm">{formatDate(event.start_date)}</p>
                                        </div>
                                    </div>
                                    
                                    {event.location && (
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <MapPin className="w-5 h-5 text-red-600" />
                                            <div>
                                                <p className="font-medium">Ubicación</p>
                                                <p className="text-sm">{event.location}</p>
                                                {event.state && <p className="text-sm text-gray-500">{event.state}, {event.country}</p>}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {event.max_participants && (
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Users className="w-5 h-5 text-green-600" />
                                            <div>
                                                <p className="font-medium">Cupo Máximo</p>
                                                <p className="text-sm">{event.max_participants} participantes</p>
                                            </div>
                                        </div>
                                    )}
                                    
                                    {event.event_distances && (
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Trophy className="w-5 h-5 text-yellow-600" />
                                            <div>
                                                <p className="font-medium">Distancias</p>
                                                <p className="text-sm">{event.event_distances.length} disponibles</p>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Información importante */}
                            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-blue-800">
                                        Información Importante
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-sm text-blue-800">
                                            Llega 1 hora antes del inicio para el check-in
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-sm text-blue-800">
                                            Trae tu identificación oficial
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-sm text-blue-800">
                                            Kit de carrera incluido en el registro
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-sm text-blue-800">
                                            Hidratación disponible en el recorrido
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Contacto */}
                            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-800">
                                        ¿Necesitas Ayuda?
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-gray-600 mb-3">
                                        Si tienes alguna pregunta sobre el registro, contáctanos:
                                    </p>
                                    <div className="space-y-2 text-sm">
                                        <p className="text-gray-700">
                                            <span className="font-medium">Email:</span> info@evento.com
                                        </p>
                                        <p className="text-gray-700">
                                            <span className="font-medium">Teléfono:</span> +1 (555) 123-4567
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}