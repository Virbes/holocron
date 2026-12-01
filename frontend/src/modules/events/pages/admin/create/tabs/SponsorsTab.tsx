// @ts-nocheck
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, ExternalLink, Image, Save } from 'lucide-react';

import type { Event } from '@/types';
import { Submit, Toast } from '@/components/app/ui';

interface Sponsor {
    name: string;
    website_url: string;
    logo: File | null;
    preview?: string;
}

interface Props {
    event?: Event;
}

export const SponsorsTab = ({ event }: Props) => {
    const [sponsors, setSponsors] = useState<Sponsor[]>([
        { name: '', website_url: '', logo: null }
    ]);

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const addSponsor = () => {
        setSponsors([...sponsors, { name: '', website_url: '', logo: null }]);
    };

    const removeSponsor = (index: number) => {
        if (sponsors.length > 1) {
            const newSponsors = sponsors.filter((_, i) => i !== index);
            setSponsors(newSponsors);
        }
    };

    const updateSponsor = (index: number, field: keyof Sponsor, value: string | File | null) => {
        const newSponsors = [...sponsors];
        newSponsors[index] = { ...newSponsors[index], [field]: value };

        // Generate preview for logo
        if (field === 'logo' && value instanceof File) {
            const preview = URL.createObjectURL(value);
            newSponsors[index].preview = preview;
        }

        setSponsors(newSponsors);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        // Validate sponsors
        const validSponsors = sponsors.filter(sponsor =>
            sponsor.name.trim() !== '' && sponsor.logo !== null
        );

        if (validSponsors.length === 0) {
            Toast.error('Debe agregar al menos un patrocinador con nombre y logo.');
            return;
        }

        const formData = new FormData();

        validSponsors.forEach((sponsor, index) => {
            formData.append(`sponsors[${index}][name]`, sponsor.name);
            formData.append(`sponsors[${index}][website_url]`, sponsor.website_url);
            if (sponsor.logo) {
                formData.append(`sponsors[${index}][logo]`, sponsor.logo);
            }
        });

        setProcessing(true);

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            forceFormData: true,
            onSuccess: () => {
                Toast.success('Patrocinadores guardados correctamente');
                setProcessing(false);
            },
            onError: (e) => {
                Toast.error('Error al guardar los patrocinadores');
                console.log(e)
                setErrors(e);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ExternalLink className="w-5 h-5" />
                    Gestión de Patrocinadores
                </CardTitle>
                <CardDescription>
                    Agregue los patrocinadores del evento. Cada patrocinador debe tener un nombre y logo.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Lista de patrocinadores existentes */}
                    {event?.sponsors && event.sponsors.length > 0 && (
                        <div>
                            <h4 className="font-medium mb-4">Patrocinadores Actuales</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                {event.sponsors.map((sponsor) => (
                                    <div key={sponsor.id} className="border rounded-lg p-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={sponsor.logo_url}
                                                alt={sponsor.name}
                                                className="w-12 h-12 object-contain rounded"
                                            />
                                            <div className="flex-1">
                                                <h5 className="font-medium">{sponsor.name}</h5>
                                                {sponsor.website_url && (
                                                    <a
                                                        href={sponsor.website_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-blue-600 hover:underline"
                                                    >
                                                        Ver sitio web
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Formulario para nuevos patrocinadores */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Agregar Nuevos Patrocinadores</h4>
                            <Button type="button" onClick={addSponsor} variant="outline" size="sm">
                                <Plus className="w-4 h-4 mr-2" />
                                Agregar Patrocinador
                            </Button>
                        </div>

                        <div className="space-y-6">
                            {sponsors.map((sponsor, index) => (
                                <div key={index} className="border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-4">
                                        <h5 className="font-medium">Patrocinador {index + 1}</h5>
                                        {sponsors.length > 1 && (
                                            <Button
                                                type="button"
                                                onClick={() => removeSponsor(index)}
                                                variant="outline"
                                                size="sm"
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Nombre del patrocinador */}
                                        <div>
                                            <Label htmlFor={`sponsor-name-${index}`}>
                                                Nombre del Patrocinador *
                                            </Label>
                                            <Input
                                                id={`sponsor-name-${index}`}
                                                type="text"
                                                value={sponsor.name}
                                                onChange={(e) => updateSponsor(index, 'name', e.target.value)}
                                                placeholder="Ej: Nike, Adidas, etc."
                                            />
                                        </div>

                                        {/* URL del sitio web */}
                                        <div>
                                            <Label htmlFor={`sponsor-url-${index}`}>
                                                URL del Sitio Web / Redes Sociales
                                            </Label>
                                            <Input
                                                id={`sponsor-url-${index}`}
                                                type="url"
                                                value={sponsor.website_url}
                                                onChange={(e) => updateSponsor(index, 'website_url', e.target.value)}
                                                placeholder="https://www.ejemplo.com"
                                            />
                                        </div>

                                        {/* Logo */}
                                        <div className="md:col-span-2">
                                            <Label htmlFor={`sponsor-logo-${index}`} className="flex items-center gap-2">
                                                <Image className="w-4 h-4" />
                                                Logo del Patrocinador *
                                            </Label>
                                            <div className="mt-2">
                                                <input
                                                    id={`sponsor-logo-${index}`}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0] || null;
                                                        updateSponsor(index, 'logo', file);
                                                    }}
                                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                                />
                                                <p className="text-sm text-gray-500 mt-1">JPG, PNG hasta 2MB</p>
                                            </div>

                                            {/* Preview del logo */}
                                            {sponsor.preview && (
                                                <div className="mt-3">
                                                    <img
                                                        src={sponsor.preview}
                                                        alt="Preview"
                                                        className="w-24 h-24 object-contain border rounded p-2"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {!event && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800">
                                Debe guardar la información general primero antes de agregar patrocinadores.
                            </p>
                        </div>
                    )}

                    {/* Información sobre patrocinadores */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Información sobre Patrocinadores</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Los logos se mostrarán en el evento como elementos clicables</li>
                            <li>• Al hacer clic, los usuarios serán redirigidos al sitio web configurado</li>
                            <li>• Los logos se redimensionarán automáticamente para mantener la consistencia</li>
                            <li>• Se recomienda usar logos con fondo transparente (PNG)</li>
                            <li>• El orden de los patrocinadores se puede ajustar después de guardar</li>
                        </ul>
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
                        <Submit processing={processing} type="submit" disabled={processing || !event}>
                            <Save className="w-4 h-4" />
                            Guardar Patrocinadores
                        </Submit>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
