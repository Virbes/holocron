// @ts-nocheck
import { FileText, Save } from 'lucide-react';
import { useFields } from "@/hooks/useFields";
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor, Submit, Toast } from '@/components/app/ui';

import type { Event } from '@/types';

interface Props {
    event?: Event;
}

export const DescriptionTab = ({ event }: Props) => {
    const { data, setData, post, processing, errors } = useFields({
        detailed_description: event?.detailed_description || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        post(`/admin/events/${event.id}/edit`, {
            onSuccess: () => {
                Toast.success('Descripción guardada correctamente');
            },
            onError: () => {
                Toast.error('Error al guardar la descripción');
            }
        });
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Descripción Detallada del Evento
                </CardTitle>
                <CardDescription>
                    Escriba una descripción detallada que explique las razones, objetivos y cualquier información relevante del evento.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <Label htmlFor="detailed_description">
                            Descripción Detallada *
                        </Label>
                        <div className="mt-2">

                            <Editor
                                content={data.detailed_description}
                                setContent={(e) => setData('detailed_description', e)}
                                placeholder="Describa el evento de manera detallada. Incluya información sobre los objetivos, la historia del evento, qué pueden esperar los participantes, requisitos especiales, etc. Mínimo 50 caracteres."
                                height={500}
                            />

                            <div className="flex justify-between mt-2">
                                {errors.detailed_description && (
                                    <p className="text-red-500 text-sm">{errors.detailed_description}</p>
                                )}
                                <div className="ml-auto">
                                    <p className="text-sm text-gray-500">
                                        {data.detailed_description.length} / 50 mínimo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {!event && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800">
                                Debe guardar la información general primero antes de escribir la descripción.
                            </p>
                        </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Consejos para una buena descripción:</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Explique el propósito y objetivo del evento</li>
                            <li>• Mencione la historia o trasfondo si lo hay</li>
                            <li>• Describa qué pueden esperar los participantes</li>
                            <li>• Incluya información sobre requisitos especiales</li>
                            <li>• Mencione cualquier característica única del evento</li>
                            <li>• Use un lenguaje claro y motivador</li>
                        </ul>
                    </div>

                    <div className="flex justify-end">
                        <Submit type="submit" processing={processing} disabled={processing || !event || data.detailed_description.length < 50}>
                            <Save className="w-4 h-4" />
                            Guardar Descripción
                        </Submit>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
