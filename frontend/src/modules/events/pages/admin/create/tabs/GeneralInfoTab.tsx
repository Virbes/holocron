// @ts-nocheck
import { cn } from '@/lib/utils';
import { useFields } from "@/hooks/useFields";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Clock, DollarSign, Flag, Save, Trash2 } from 'lucide-react';
import { Editor, Submit, Toast } from '@/components/app/ui';

import { styles } from '@/../css';

import type { Event, EventType } from '@/types';

interface Props {
    event?: Event;
    eventTypes: EventType[];
    modalities: Array<{ value: string, label: string }>;
}

export const GeneralInfoTab = ({ event, eventTypes, modalities }: Props) => {
    const { data, setData, post, put, processing, errors, reset } = useFields({
        name: event?.name || '',
        event_type_id: event?.event_type_id || '',
        location: event?.location || '',
        place: event?.place || '',
        country: event?.country || '',
        state: event?.state || '',
        modality: event?.modality || '',
        start_date: event?.start_date ? new Date(event.start_date).toISOString().split('T')[0] : '',
        end_date: event?.end_date ? new Date(event.end_date).toISOString().split('T')[0] : '',
        start_time: event?.start_time || '',
        price: event?.price || '',
        race_type: event?.race_type || '',
        max_participants: event?.max_participants || '',
        description: event?.description || '',
    });

    const handleSubmit = () => {
        if (event) {
            put(`/admin/events/${event.id}/edit`, {
                onSuccess: () => {
                    Toast.success('Información general actualizada correctamente');
                },
                onError: () => {
                    Toast.error('Error al actualizar la información general');
                }
            });
        } else {
            post("/admin/events/create", {
                onSuccess: () => {
                    Toast.success('Información general guardada correctamente');
                },
                onError: () => {
                    Toast.error('Error al guardar la información general');
                }
            });
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Flag className="w-5 h-5" />
                    Información General del Evento
                </CardTitle>
                <CardDescription>
                    Complete la información básica del evento. Los campos marcados con * son obligatorios.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nombre del Evento */}
                    <div className="md:col-span-2 grid space-y-2">
                        <Label htmlFor="name">Nombre del Evento *</Label>
                        <Input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Ej: Carrera Ruta Rosa 2025"
                            className={cn(errors.name && styles.invalidInput)}
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Tipo de Evento */}
                    <div className="grid space-y-2">
                        <Label htmlFor="event_type_id">Tipo de Evento *</Label>
                        <Select value={data.event_type_id.toString()} onValueChange={(value) => setData('event_type_id', parseInt(value))}>
                            <SelectTrigger className={cn(errors.event_type_id && styles.invalidInput)}>
                                <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {eventTypes.map((type, index) => (
                                    <SelectItem key={index} value={type.id.toString()}>
                                        {type.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.event_type_id && <p className="text-red-500 text-sm mt-1">{errors.event_type_id}</p>}
                    </div>

                    {/* Modalidad */}
                    <div className="grid space-y-2">
                        <Label htmlFor="modality">Modalidad *</Label>
                        <Select value={data.modality} onValueChange={(value) => setData('modality', value)}>
                            <SelectTrigger className={cn(errors.modality && styles.invalidInput)}>
                                <SelectValue placeholder="Seleccionar modalidad" />
                            </SelectTrigger>
                            <SelectContent>
                                {modalities.map((modality, index) => (
                                    <SelectItem key={index} value={modality.value}>
                                        {modality.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.modality && <p className="text-red-500 text-sm mt-1">{errors.modality}</p>}
                    </div>

                    {/* Ubicación */}
                    <div className="grid space-y-2">
                        <Label htmlFor="location" className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Ubicación *
                        </Label>
                        <Input
                            id="location"
                            type="text"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            placeholder="Ej: Parque Central"
                            className={cn(errors.location && styles.invalidInput)}
                        />
                        {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
                    </div>

                    {/* Lugar específico */}
                    <div className="grid space-y-2">
                        <Label htmlFor="place">Lugar específico</Label>
                        <Input
                            id="place"
                            type="text"
                            value={data.place}
                            onChange={(e) => setData('place', e.target.value)}
                            placeholder="Ej: Cancha de fútbol principal"
                        />
                    </div>

                    {/* País */}
                    <div className="grid space-y-2">
                        <Label htmlFor="country">País *</Label>
                        <Input
                            id="country"
                            type="text"
                            value={data.country}
                            onChange={(e) => setData('country', e.target.value)}
                            placeholder="Ej: Colombia"
                            className={cn(errors.country && styles.invalidInput)}
                        />
                        {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                    </div>

                    {/* Estado */}
                    <div className="grid space-y-2">
                        <Label htmlFor="state">Estado/Departamento *</Label>
                        <Input
                            id="state"
                            type="text"
                            value={data.state}
                            onChange={(e) => setData('state', e.target.value)}
                            placeholder="Ej: Cundinamarca"
                            className={cn(errors.state && styles.invalidInput)}
                        />
                        {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                    </div>

                    {/* Fecha de inicio */}
                    <div className="grid space-y-2">
                        <Label htmlFor="start_date" className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Fecha de Inicio *
                        </Label>
                        <Input
                            id="start_date"
                            type="date"
                            value={data.start_date}
                            onChange={(e) => setData('start_date', e.target.value)}
                            className={cn(errors.start_date && styles.invalidInput)}
                        />
                        {errors.start_date && <p className="text-red-500 text-sm mt-1">{errors.start_date}</p>}
                    </div>

                    {/* Fecha de fin */}
                    <div className="grid space-y-2">
                        <Label htmlFor="end_date">Fecha de Fin</Label>
                        <Input
                            id="end_date"
                            type="date"
                            value={data.end_date}
                            onChange={(e) => setData('end_date', e.target.value)}
                            className={cn(errors.end_date && styles.invalidInput)}
                        />
                        {errors.end_date && <p className="text-red-500 text-sm mt-1">{errors.end_date}</p>}
                    </div>

                    {/* Hora de inicio */}
                    <div className="grid space-y-2">
                        <Label htmlFor="start_time" className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Hora de Inicio *
                        </Label>
                        <Input
                            id="start_time"
                            type="time"
                            value={data.start_time}
                            onChange={(e) => setData('start_time', e.target.value)}
                            className={cn(errors.start_time && styles.invalidInput)}
                        />
                        {errors.start_time && <p className="text-red-500 text-sm mt-1">{errors.start_time}</p>}
                    </div>

                    {/* Precio */}
                    <div className="grid space-y-2">
                        <Label htmlFor="price" className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            Precio *
                        </Label>
                        <Input
                            id="price"
                            type="number"
                            step="0.01"
                            min="0"
                            value={data.price}
                            onChange={(e) => setData('price', e.target.value)}
                            placeholder="0.00"
                            className={cn(errors.price && styles.invalidInput)}
                        />
                        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
                    </div>

                    {/* Tipo de Carrera */}
                    <div className="grid space-y-2">
                        <Label htmlFor="race_type">Tipo de Carrera *</Label>
                        <Input
                            id="race_type"
                            type="text"
                            value={data.race_type}
                            onChange={(e) => setData('race_type', e.target.value)}
                            placeholder="Ej: Pedestre, Ciclismo, Triatlón"
                            className={cn(errors.race_type && styles.invalidInput)}
                        />
                        {errors.race_type && <p className="text-red-500 text-sm mt-1">{errors.race_type}</p>}
                    </div>

                    {/* Máximo de participantes */}
                    <div className="grid space-y-2">
                        <Label htmlFor="max_participants">Máximo de Participantes</Label>
                        <Input
                            id="max_participants"
                            type="number"
                            min="1"
                            value={data.max_participants}
                            onChange={(e) => setData('max_participants', e.target.value)}
                            placeholder="Dejar vacío para sin límite"
                            className={cn(errors.max_participants && styles.invalidInput)}
                        />
                        {errors.max_participants && <p className="text-red-500 text-sm mt-1">{errors.max_participants}</p>}
                    </div>

                    {/* Descripción básica */}
                    <div className="md:col-span-2 grid space-y-2">
                        <Label htmlFor="description">Descripción Básica</Label>
                        <Editor
                            content={data.description}
                            setContent={(e) => setData('description', e)}
                            height={300}
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => reset()}
                        disabled={processing}
                    >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Limpiar
                    </Button>
                    <Submit type="button" processing={processing} onClick={handleSubmit}>
                        <Save className="w-4 h-4" />
                        {event ? 'Actualizar Información' : 'Guardar y Continuar'}
                    </Submit>
                </div>
            </CardContent>
        </Card>
    );
}
