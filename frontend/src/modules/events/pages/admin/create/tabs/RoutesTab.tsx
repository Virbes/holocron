// @ts-nocheck
import { useState } from 'react';
import { useFields } from "@/hooks/useFields";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, MapPin, Image, Navigation, Save } from 'lucide-react';
import { Submit } from '@/components/app/ui';
import { Toast } from '@/components/app/ui';

import type { Event } from '@/types';

interface Route {
    name: string;
    description: string;
    distance: string;
    image: File | null;
    latitude: string;
    longitude: string;
    preview?: string;
}

interface Props {
    event?: Event;
}

export const RoutesTab = ({ event }: Props) => {
    const [routes, setRoutes] = useState<Route[]>([
        {
            name: '',
            description: '',
            distance: '',
            image: null,
            latitude: '',
            longitude: ''
        }
    ]);

    // const { processing, errors } = useFields();
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const addRoute = () => {
        setRoutes([...routes, {
            name: '',
            description: '',
            distance: '',
            image: null,
            latitude: '',
            longitude: ''
        }]);
    };

    const removeRoute = (index: number) => {
        if (routes.length > 1) {
            const filtered = routes.filter((_, i) => i !== index);
            setRoutes(filtered);
        }
    };

    const updateRoute = (index: number, field: keyof Route, value: string | File | null) => {
        const updated = [...routes];
        updated[index] = { ...updated[index], [field]: value };

        // Generate preview for image
        if (field === 'image' && value instanceof File) {
            const preview = URL.createObjectURL(value);
            updated[index].preview = preview;
        }

        setRoutes(updated);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        // Validate routes
        const validRoutes = routes.filter(route =>
            route.name.trim() !== '' &&
            route.distance.trim() !== ''
        );

        if (validRoutes.length === 0) {
            Toast.error('Debe agregar al menos una ruta válida.');
            return;
        }

        const formData = new FormData();

        validRoutes.forEach((route, index) => {
            formData.append(`routes[${index}][name]`, route.name);
            formData.append(`routes[${index}][description]`, route.description);
            formData.append(`routes[${index}][distance]`, route.distance);
            formData.append(`routes[${index}][latitude]`, route.latitude);
            formData.append(`routes[${index}][longitude]`, route.longitude);
            if (route.image) {
                formData.append(`routes[${index}][image]`, route.image);
            }
        });

        setProcessing(true);

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            forceFormData: true,
            onSuccess: () => {
                // Reset form
                setRoutes([{
                    name: '',
                    description: '',
                    distance: '',
                    image: null,
                    latitude: '',
                    longitude: ''
                }]);
                setProcessing(false);
                Toast.success('Rutas guardadas correctamente');
            },
            onError: (e) => {
                Toast.error('Error al guardar las rutas');
                console.log(e)
                setErrors(e);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    const getCurrentLocation = (index: number) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    updateRoute(index, 'latitude', position.coords.latitude.toString());
                    updateRoute(index, 'longitude', position.coords.longitude.toString());
                },
                (error) => {
                    Toast.error('Error obteniendo ubicación: ' + error.message);
                }
            );
        } else {
            Toast.error('Geolocalización no es soportada por este navegador.');
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Rutas del Evento
                </CardTitle>
                <CardDescription>
                    Configure las rutas del evento con imágenes y ubicaciones en mapa. Al menos debe agregar una ruta.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Rutas existentes */}
                    {event?.routes && event.routes.length > 0 && (
                        <div>
                            <h4 className="font-medium mb-4">Rutas Actuales</h4>
                            <div className="space-y-4 mb-6">
                                {event.routes.map((route) => (
                                    <div key={route.id} className="border rounded-lg p-4 bg-gray-50">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <h5 className="font-medium">{route.name}</h5>
                                                <p className="text-sm text-gray-600">{route.description}</p>
                                                <div className="mt-2">
                                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                                        {route.distance} km
                                                    </span>
                                                </div>
                                            </div>

                                            {route.image_url && (
                                                <div>
                                                    <img
                                                        src={route.image_url}
                                                        alt={route.name}
                                                        className="w-full h-24 object-cover rounded"
                                                    />
                                                </div>
                                            )}

                                            <div>
                                                {route.latitude && route.longitude && (
                                                    <div className="text-sm">
                                                        <p className="text-gray-600">Coordenadas:</p>
                                                        <p>Lat: {route.latitude}</p>
                                                        <p>Lng: {route.longitude}</p>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="mt-2"
                                                            asChild
                                                        >
                                                            <a
                                                                href={`https://maps.google.com/?q=${route.latitude},${route.longitude}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                Ver en Mapa
                                                            </a>
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Formulario para nuevas rutas */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Agregar Nuevas Rutas</h4>
                            <Button type="button" onClick={addRoute} variant="outline" size="sm" className="cursor-pointer">
                                <Plus className="w-4 h-4 mr-2" />
                                Agregar Ruta
                            </Button>
                        </div>

                        <div className="space-y-6">
                            {routes.map((route, index) => (
                                <div key={index} className="border rounded-lg p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h5 className="font-medium">Ruta {index + 1}</h5>
                                        {routes.length > 1 && (
                                            <Button
                                                type="button"
                                                onClick={() => removeRoute(index)}
                                                variant="outline"
                                                size="sm"
                                                className="text-red-600 hover:text-red-700 cursor-pointer"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Nombre de la ruta */}
                                        <div className="grid space-y-2">
                                            <Label htmlFor={`route-name-${index}`}>
                                                Nombre de la Ruta *
                                            </Label>
                                            <Input
                                                id={`route-name-${index}`}
                                                type="text"
                                                value={route.name}
                                                onChange={(e) => updateRoute(index, 'name', e.target.value)}
                                                placeholder="Ej: Ruta 5K, Ruta Principal"
                                            />
                                        </div>

                                        {/* Distancia */}
                                        <div className="grid space-y-2">
                                            <Label htmlFor={`route-distance-${index}`}>
                                                Distancia (km) *
                                            </Label>
                                            <Input
                                                id={`route-distance-${index}`}
                                                type="number"
                                                step="0.1"
                                                min="0.1"
                                                value={route.distance}
                                                onChange={(e) => updateRoute(index, 'distance', e.target.value)}
                                                placeholder="Ej: 5.0, 10.0, 21.1"
                                            />
                                        </div>

                                        {/* Descripción */}
                                        <div className="md:col-span-2 grid space-y-2">
                                            <Label htmlFor={`route-description-${index}`}>
                                                Descripción de la Ruta
                                            </Label>
                                            <Textarea
                                                id={`route-description-${index}`}
                                                value={route.description}
                                                onChange={(e) => updateRoute(index, 'description', e.target.value)}
                                                placeholder="Describa el recorrido, puntos de interés, nivel de dificultad, etc."
                                                rows={3}
                                            />
                                        </div>

                                        {/* Imagen de la ruta */}
                                        <div className="md:col-span-2 grid space-y-2">
                                            <Label htmlFor={`route-image-${index}`} className="flex items-center gap-2">
                                                <Image className="w-4 h-4" />
                                                Imagen del Recorrido
                                            </Label>
                                            <div className="mt-2">
                                                <input
                                                    id={`route-image-${index}`}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0] || null;
                                                        updateRoute(index, 'image', file);
                                                    }}
                                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                                />
                                                <p className="text-sm text-gray-500 mt-1">JPG, PNG hasta 2MB</p>
                                            </div>

                                            {/* Preview de la imagen */}
                                            {route.preview && (
                                                <div className="mt-3">
                                                    <img
                                                        src={route.preview}
                                                        alt="Preview"
                                                        className="w-full max-w-md h-48 object-cover border rounded"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* Coordenadas GPS */}
                                        <div className="md:col-span-2 grid space-y-2">
                                            <div className="flex items-center justify-between mb-2">
                                                <Label className="flex items-center gap-2">
                                                    <Navigation className="w-4 h-4" />
                                                    Ubicación Geográfica (Opcional)
                                                </Label>
                                                <Button
                                                    type="button"
                                                    onClick={() => getCurrentLocation(index)}
                                                    variant="outline"
                                                    size="sm"
                                                    className="cursor-pointer"
                                                >
                                                    Usar Mi Ubicación
                                                </Button>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor={`route-latitude-${index}`}>
                                                        Latitud
                                                    </Label>
                                                    <Input
                                                        id={`route-latitude-${index}`}
                                                        type="number"
                                                        step="any"
                                                        min="-90"
                                                        max="90"
                                                        value={route.latitude}
                                                        onChange={(e) => updateRoute(index, 'latitude', e.target.value)}
                                                        placeholder="Ej: 4.7110"
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor={`route-longitude-${index}`}>
                                                        Longitud
                                                    </Label>
                                                    <Input
                                                        id={`route-longitude-${index}`}
                                                        type="number"
                                                        step="any"
                                                        min="-180"
                                                        max="180"
                                                        value={route.longitude}
                                                        onChange={(e) => updateRoute(index, 'longitude', e.target.value)}
                                                        placeholder="Ej: -74.0721"
                                                    />
                                                </div>
                                            </div>

                                            {route.latitude && route.longitude && (
                                                <div className="mt-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        asChild
                                                        className="cursor-pointer"
                                                    >
                                                        <a
                                                            href={`https://maps.google.com/?q=${route.latitude},${route.longitude}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Ver en Google Maps
                                                        </a>
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Preview de la ruta */}
                                    {route.name && route.distance && (
                                        <div className="mt-4 p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                                            <div className="flex items-center gap-3">
                                                <MapPin className="w-5 h-5 text-green-600" />
                                                <div>
                                                    <h6 className="font-semibold text-green-900">{route.name}</h6>
                                                    <p className="text-sm text-green-700">
                                                        Distancia: {route.distance} km
                                                        {route.latitude && route.longitude && (
                                                            <span className="ml-2">• Con ubicación GPS</span>
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {!event && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800">
                                Debe guardar la información general primero antes de agregar rutas.
                            </p>
                        </div>
                    )}

                    {/* Información sobre rutas */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Información sobre Rutas</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
                            <div>
                                <h5 className="font-semibold mb-2">Recomendaciones:</h5>
                                <ul className="space-y-1">
                                    <li>• Use nombres descriptivos para cada ruta</li>
                                    <li>• Incluya la distancia exacta en kilómetros</li>
                                    <li>• Agregue coordenadas GPS para ubicación precisa</li>
                                    <li>• Use imágenes claras del recorrido o mapa</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold mb-2">Funcionalidades:</h5>
                                <ul className="space-y-1">
                                    <li>• Los participantes pueden ver las rutas</li>
                                    <li>• Las coordenadas se muestran en mapas interactivos</li>
                                    <li>• Las imágenes ayudan a visualizar el recorrido</li>
                                    <li>• Cada ruta puede tener diferentes distancias</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {errors && Object.keys(errors).length > 0 && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <h4 className="font-medium text-red-900 mb-2">Errores de validación:</h4>
                            <ul className="text-sm text-red-800 space-y-1">
                                {Object.entries(errors).map(([key, message]) => (
                                    <li key={key}>• {message}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <Submit type="submit" processing={processing} disabled={processing || !event}>
                            <Save className="w-4 h-4" />
                            Guardar Rutas
                        </Submit>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
