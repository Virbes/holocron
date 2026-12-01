// @ts-nocheck
import { useFields } from "@/hooks/useFields";
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Save } from 'lucide-react';

import type { Event } from '@/types';
import { Editor, Submit, Toast } from '@/components/app/ui';

interface Props {
    event?: Event;
}

export const PrizeDescriptionTab = ({ event }: Props) => {
    const { data, setData, post, processing, errors } = useFields({
        prize_description: event?.prize_description || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        post(`/admin/events/${event.id}/edit`, {
            onSuccess: () => {
                Toast.success('Descripción de premiación guardada correctamente');
            },
            onError: () => {
                Toast.error('Error al guardar la descripción de premiación');
            }
        });
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Descripción Detallada de la Premiación
                </CardTitle>
                <CardDescription>
                    Describa detalladamente la premiación, especificando los premios que se entregarán a los ganadores y demás información relevante.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <Label htmlFor="prize_description">
                            Descripción de Premiación *
                        </Label>
                        <div className="mt-2">
                            <Editor
                                content={data.prize_description}
                                setContent={(e) => setData('prize_description', e)}
                                placeholder="Describa la premiación del evento. Incluya información sobre los premios para cada categoría, criterios de evaluación, ceremonias de premiación, etc. Mínimo 20 caracteres."
                                height={500}
                            />


                            <div className="flex justify-between mt-2">
                                {errors.prize_description && (
                                    <p className="text-red-500 text-sm">{errors.prize_description}</p>
                                )}
                                <div className="ml-auto">
                                    <p className="text-sm text-gray-500">
                                        {data.prize_description.length} / 20 mínimo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {!event && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800">
                                Debe guardar la información general primero antes de escribir la descripción de premiación.
                            </p>
                        </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Información a incluir en la premiación:</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Premios para cada posición (1er, 2do, 3er lugar)</li>
                            <li>• Premios específicos por categoría si los hay</li>
                            <li>• Criterios de evaluación y clasificación</li>
                            <li>• Hora y lugar de la ceremonia de premiación</li>
                            <li>• Premios especiales (participación, mejor tiempo, etc.)</li>
                            <li>• Valor monetario de los premios si aplica</li>
                            <li>• Patrocinadores de los premios</li>
                        </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <h4 className="font-medium text-green-900 mb-2">Ejemplo de estructura:</h4>
                            <div className="text-sm text-green-800">
                                <p><strong>Categoría General:</strong></p>
                                <p>• 1er lugar: Trofeo + $500,000</p>
                                <p>• 2do lugar: Medalla + $300,000</p>
                                <p>• 3er lugar: Medalla + $200,000</p>
                                <br />
                                <p><strong>Categorías Especiales:</strong></p>
                                <p>• Mejor tiempo femenino</p>
                                <p>• Mejor tiempo masculino</p>
                            </div>
                        </div>

                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                            <h4 className="font-medium text-purple-900 mb-2">Premiación ceremonial:</h4>
                            <div className="text-sm text-purple-800">
                                <p><strong>Lugar:</strong> Tarima principal</p>
                                <p><strong>Hora:</strong> 30 min después del último corredor</p>
                                <p><strong>Incluye:</strong></p>
                                <p>• Entrega de trofeos y medallas</p>
                                <p>• Reconocimiento a patrocinadores</p>
                                <p>• Fotografías oficiales</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Submit type="submit" processing={processing} disabled={processing || !event || data.prize_description.length < 20}>
                            <Save className="w-4 h-4" />
                            Guardar Descripción de Premiación
                        </Submit>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
