// @ts-nocheck
import { useNavigate } from "react-router-dom";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, AlertCircle, Circle, Rocket, Eye } from 'lucide-react';

import type { Event } from '@/types';

interface Props {
    event?: Event;
}

export const CompletionStatusTab = ({ event }: Props) => {
    const navigate = useNavigate();
    if (!event) {
        return (
            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-500" />
                        Estado de Completitud
                    </CardTitle>
                    <CardDescription>
                        Primero debe guardar la información general del evento.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <p className="text-gray-500">No hay evento para revisar.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const checks = event.completion_checks || {};
    const completionPercentage = event.completion_percentage || 0;
    
    const sections = [
        {
            key: 'general_info',
            label: 'Información General',
            description: 'Datos básicos del evento',
            required: true,
            completed: checks.general_info
        },
        {
            key: 'files',
            label: 'Archivos',
            description: 'Logo y convocatoria (obligatorios)',
            required: true,
            completed: checks.files
        },
        {
            key: 'description',
            label: 'Descripción del Evento',
            description: 'Descripción detallada',
            required: true,
            completed: checks.description
        },
        {
            key: 'prize_description',
            label: 'Descripción de Premiación',
            description: 'Información sobre premios',
            required: true,
            completed: checks.prize_description
        },
        {
            key: 'sponsors',
            label: 'Patrocinadores',
            description: 'Lista de patrocinadores',
            required: false,
            completed: checks.sponsors
        },
        {
            key: 'categories',
            label: 'Categorías',
            description: 'Categorías del evento',
            required: true,
            completed: checks.categories
        },
        {
            key: 'routes',
            label: 'Rutas',
            description: 'Rutas del evento',
            required: false,
            completed: checks.routes
        }
    ];

    const requiredSections = sections.filter(s => s.required);
    const completedRequired = requiredSections.filter(s => s.completed).length;
    const allRequiredCompleted = completedRequired === requiredSections.length;

    const handlePublish = () => {
        if (confirm('¿Está seguro de que desea publicar este evento? Una vez publicado estará visible para los participantes.')) {
            undefined;
        }
    };

    const handleViewEvent = () => {
        navigate(`/events/${event.slug}`);
    };

    const getStatusIcon = (completed: boolean, required: boolean) => {
        if (completed) {
            return <CheckCircle className="w-5 h-5 text-green-600" />;
        } else if (required) {
            return <AlertCircle className="w-5 h-5 text-red-600" />;
        } else {
            return <Circle className="w-5 h-5 text-gray-400" />;
        }
    };

    const getStatusColor = () => {
        if (event.completion_status === 'published') return 'bg-green-100 text-green-800';
        if (event.completion_status === 'ready_to_publish') return 'bg-yellow-100 text-yellow-800';
        return 'bg-gray-100 text-gray-800';
    };

    const getStatusText = () => {
        switch (event.completion_status) {
            case 'published': return 'Publicado';
            case 'ready_to_publish': return 'Listo para Publicar';
            default: return 'Borrador';
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Rocket className="w-5 h-5" />
                    Estado de Completitud del Evento
                </CardTitle>
                <CardDescription>
                    Revise el progreso del evento y publíquelo cuando esté completo.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Estado General */}
                <div className="bg-slate-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-lg font-semibold">{event.name}</h3>
                            <p className="text-sm text-gray-600">ID: {event.event_id || 'Pendiente'}</p>
                        </div>
                        <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
                                {getStatusText()}
                            </span>
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Progreso general</span>
                            <span>{completionPercentage}%</span>
                        </div>
                        <Progress value={completionPercentage} className="w-full" />
                    </div>
                </div>

                {/* Checklist de secciones */}
                <div>
                    <h4 className="font-medium mb-4">Checklist de Completitud</h4>
                    <div className="space-y-3">
                        {sections.map((section) => (
                            <div key={section.key} className="flex items-center gap-3 p-3 border rounded-lg">
                                {getStatusIcon(section.completed, section.required)}
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h5 className="font-medium">{section.label}</h5>
                                        {section.required && (
                                            <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                                Obligatorio
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600">{section.description}</p>
                                </div>
                                <div className="text-sm">
                                    {section.completed ? (
                                        <span className="text-green-600 font-medium">Completado</span>
                                    ) : section.required ? (
                                        <span className="text-red-600 font-medium">Pendiente</span>
                                    ) : (
                                        <span className="text-gray-400">Opcional</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Resumen de Requerimientos */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Resumen de Requerimientos</h4>
                    <div className="text-sm text-blue-800 space-y-1">
                        <p>• Secciones obligatorias completadas: {completedRequired} de {requiredSections.length}</p>
                        <p>• Progreso general: {completionPercentage}%</p>
                        <p>• Estado: {getStatusText()}</p>
                    </div>
                </div>

                {/* Acciones */}
                <div className="border-t pt-6">
                    <div className="flex gap-4">
                        {event.completion_status === 'published' ? (
                            <Button onClick={handleViewEvent} className="flex items-center gap-2">
                                <Eye className="w-4 h-4" />
                                Ver Evento Publicado
                            </Button>
                        ) : allRequiredCompleted ? (
                            <Button onClick={handlePublish} className="flex items-center gap-2">
                                <Rocket className="w-4 h-4" />
                                Publicar Evento
                            </Button>
                        ) : (
                            <Button disabled className="flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                Complete las secciones obligatorias
                            </Button>
                        )}
                        
                        <Button variant="outline" onClick={() => window.location.reload()}>
                            Actualizar Estado
                        </Button>
                    </div>
                    
                    {!allRequiredCompleted && (
                        <p className="text-sm text-gray-600 mt-2">
                            Complete todas las secciones obligatorias para poder publicar el evento.
                        </p>
                    )}
                </div>

                {/* Información adicional */}
                {event.completion_status === 'published' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-medium text-green-900 mb-2">¡Evento Publicado!</h4>
                        <p className="text-sm text-green-800">
                            Su evento está ahora visible para los participantes y disponible para inscripciones.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
