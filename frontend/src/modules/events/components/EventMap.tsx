// @ts-nocheck
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Download, ExternalLink, Info } from 'lucide-react';

interface Checkpoint {
    id: number;
    name: string;
    distance: number;
    description?: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}

interface EventMapProps {
    routeMapUrl: string;
    gpxFileUrl?: string;
    checkpoints?: Checkpoint[];
    location: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}

export function EventMap({ 
    routeMapUrl, 
    gpxFileUrl, 
    checkpoints = [], 
    location,
    coordinates 
}: EventMapProps) {
    const [selectedCheckpoint, setSelectedCheckpoint] = useState<Checkpoint | null>(null);

    // Mock coordinates si no están disponibles
    const defaultCoordinates = {
        lat: 40.4168,
        lng: -3.7038
    };

    const eventCoords = coordinates || defaultCoordinates;

    const openGoogleMaps = () => {
        const url = `https://www.google.com/maps?q=${eventCoords.lat},${eventCoords.lng}`;
        window.open(url, '_blank');
    };

    const openGoogleMapsDirections = () => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${eventCoords.lat},${eventCoords.lng}`;
        window.open(url, '_blank');
    };

    return (
        <Card className="border-0 shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-2">
                    <MapPin className="w-6 h-6" />
                    <span>Ubicación y Ruta</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Mapa de la ruta */}
                <div className="relative">
                    <div className="h-80 bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                            src={routeMapUrl} 
                            alt="Mapa de la ruta del evento"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        
                        {/* Marcador del evento */}
                        <div className="absolute top-4 left-4">
                            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-2">
                                <MapPin className="w-4 h-4" />
                                <span>Evento</span>
                            </div>
                        </div>

                        {/* Checkpoints en el mapa */}
                        {checkpoints.map((checkpoint, index) => (
                            <div
                                key={checkpoint.id}
                                className="absolute cursor-pointer"
                                style={{
                                    top: `${20 + (index * 15)}%`,
                                    left: `${30 + (index * 10)}%`
                                }}
                                onClick={() => setSelectedCheckpoint(checkpoint)}
                            >
                                <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold hover:bg-blue-600 transition-colors">
                                    {index + 1}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Información del checkpoint seleccionado */}
                    {selectedCheckpoint && (
                        <div className="absolute top-4 right-4 bg-white rounded-lg p-4 shadow-lg max-w-xs">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-blue-600">
                                    Checkpoint {selectedCheckpoint.name}
                                </h4>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedCheckpoint(null)}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    ×
                                </Button>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                                {selectedCheckpoint.description}
                            </p>
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Navigation className="w-4 h-4" />
                                <span>{selectedCheckpoint.distance}km</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Información de ubicación */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <h4 className="font-semibold text-lg flex items-center space-x-2">
                            <Info className="w-5 h-5 text-blue-600" />
                            <span>Información de Ubicación</span>
                        </h4>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p><strong>Lugar:</strong> {location}</p>
                            {coordinates && (
                                <>
                                    <p><strong>Latitud:</strong> {coordinates.lat}°</p>
                                    <p><strong>Longitud:</strong> {coordinates.lng}°</p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h4 className="font-semibold text-lg">Acciones</h4>
                        <div className="space-y-2">
                            <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={openGoogleMaps}
                            >
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Ver en Google Maps
                            </Button>
                            <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={openGoogleMapsDirections}
                            >
                                <Navigation className="w-4 h-4 mr-2" />
                                Cómo llegar
                            </Button>
                            {gpxFileUrl && (
                                <Button 
                                    variant="outline" 
                                    className="w-full justify-start"
                                    onClick={() => window.open(gpxFileUrl, '_blank')}
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Descargar GPX
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Checkpoints list */}
                {checkpoints.length > 0 && (
                    <div className="border-t pt-6">
                        <h4 className="font-semibold text-lg mb-4">Checkpoints de la Ruta</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {checkpoints.map((checkpoint, index) => (
                                <div
                                    key={checkpoint.id}
                                    className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer"
                                    onClick={() => setSelectedCheckpoint(checkpoint)}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <span className="text-blue-600 font-bold text-sm">
                                                {index + 1}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h5 className="font-semibold text-sm">{checkpoint.name}</h5>
                                            <p className="text-xs text-gray-500">
                                                {checkpoint.distance}km
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
