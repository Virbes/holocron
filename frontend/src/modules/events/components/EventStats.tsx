// @ts-nocheck
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Users, Clock, MapPin, Mountain } from 'lucide-react';

interface EventStatsProps {
    maxParticipants: number;
    currentParticipants: number;
    daysUntilEvent: number;
    distance: number;
    elevation: number;
}

export function EventStats({ 
    maxParticipants, 
    currentParticipants, 
    daysUntilEvent, 
    distance, 
    elevation 
}: EventStatsProps) {
    const participationPercentage = (currentParticipants / maxParticipants) * 100;
    const remainingSpots = maxParticipants - currentParticipants;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Participantes */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                <CardContent className="px-6 py-0 text-center">
                    <Users className="w-8 text-blue-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-blue-900 mb-2">
                        {currentParticipants}/{maxParticipants}
                    </div>
                    <div className="text-sm text-blue-700 mb-3">Participantes</div>
                    <Progress value={participationPercentage} className="h-2" />
                    <div className="text-xs text-blue-600 mt-2">
                        {remainingSpots} cupos disponibles 
                    </div>
                </CardContent>
            </Card>

            {/* Días hasta el evento */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                <CardContent className="px-6 py-0 text-center">
                    <Clock className="w-8 text-green-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-green-900 mb-2">
                        {daysUntilEvent}
                    </div>
                    <div className="text-sm text-green-700">
                        {daysUntilEvent === 1 ? 'Día' : 'Días'} restantes
                    </div>
                    {daysUntilEvent <= 7 && (
                        <div className="text-xs text-green-600 mt-2 font-semibold">
                            ¡Última semana!
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Distancia */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
                <CardContent className="px-6 py-0 text-center">
                    <MapPin className="w-8 text-purple-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-purple-900 mb-2">
                        {distance}km
                    </div>
                    <div className="text-sm text-purple-700">Distancia total</div>
                    <div className="text-xs text-purple-600 mt-2">
                        Ruta principal
                    </div>
                </CardContent>
            </Card>

            {/* Elevación */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
                <CardContent className="px-6 py-0 text-center">
                    <Mountain className="w-8 text-orange-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-orange-900 mb-2">
                        {elevation}m
                    </div>
                    <div className="text-sm text-orange-700">Desnivel total</div>
                    <div className="text-xs text-orange-600 mt-2">
                        Acumulado
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
