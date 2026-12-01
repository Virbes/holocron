// @ts-nocheck
import { useState } from 'react';
import { useFields } from "@/hooks/useFields";
import { Button } from '@/components/ui/button';
import { Submit, Toast } from '@/components/app/ui';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Image, Trash2, Eye, Save } from 'lucide-react';

import type { Event } from '@/types';

interface Props {
    event?: Event;
}

export const FilesTab = ({ event }: Props) => {
    const { data, setData, post, processing, errors } = useFields({
        logo: null as File | null,
        convocatoria: null as File | null,
        event_image: null as File | null,
        shirt_design: [] as File[],
        medal_design: [] as File[],
        promotional_design: [] as File[],
        promotional_descriptions: [] as string[],
    });

    const [previews, setPreviews] = useState<{ [key: string]: string[] }>({});

    const handleFileChange = (fileType: string, files: FileList | null) => {
        if (!files) return;

        if (fileType === 'shirt_design' || fileType === 'medal_design' || fileType === 'promotional_design') {
            const fileArray = Array.from(files);
            setData(fileType as any, fileArray);

            // Generate previews for images
            const newPreviews: string[] = [];
            fileArray.forEach((file) => {
                if (file.type.startsWith('image/')) {
                    const url = URL.createObjectURL(file);
                    newPreviews.push(url);
                }
            });
            setPreviews(prev => ({ ...prev, [fileType]: newPreviews }));
        } else {
            const file = files[0];
            setData(fileType as any, file);

            // Generate preview for single image
            if (file && file.type.startsWith('image/')) {
                const url = URL.createObjectURL(file);
                setPreviews(prev => ({ ...prev, [fileType]: [url] }));
            }
        }
    };

    const removeFile = (fileType: string, index?: number) => {
        if (index !== undefined) {
            // Remove from array
            const currentFiles = data[fileType as keyof typeof data] as File[];
            const newFiles = currentFiles.filter((_, i) => i !== index);
            setData(fileType as any, newFiles);

            // Remove preview
            const currentPreviews = previews[fileType] || [];
            const newPreviews = currentPreviews.filter((_, i) => i !== index);
            setPreviews(prev => ({ ...prev, [fileType]: newPreviews }));
        } else {
            // Remove single file
            setData(fileType as any, null);
            setPreviews(prev => ({ ...prev, [fileType]: [] }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        post(`/admin/events/${event.id}/edit`, {
            forceFormData: true,
            onSuccess: () => {
                Toast.success('Archivos guardados correctamente');
            },
            onError: () => {
                Toast.error('Error al guardar los archivos');
            }
        });
    };

    const getExistingFiles = (type: string) => {
        if (!event?.files) return [];
        return event.files.filter(file => file.file_type === type);
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Carga de Archivos
                </CardTitle>
                <CardDescription>
                    Suba los archivos necesarios para el evento. Los archivos marcados con * son obligatorios.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Logo del Evento */}
                    <div>
                        <Label htmlFor="logo" className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            Logotipo del Evento *
                        </Label>
                        <div className="mt-2">
                            <input
                                id="logo"
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileChange('logo', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">JPG, PNG hasta 2MB</p>
                            {errors.logo && <p className="text-red-500 text-sm mt-1">{errors.logo}</p>}
                        </div>

                        {/* Preview and existing files */}
                        <div className="mt-3 flex flex-wrap gap-3">
                            {previews.logo?.map((preview, index) => (
                                <div key={index} className="relative">
                                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded border" />
                                    <button
                                        type="button"
                                        onClick={() => removeFile('logo')}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {getExistingFiles('logo').map((file) => (
                                <div key={file.id} className="relative">
                                    <img src={file.file_url} alt="Existing" className="w-20 h-20 object-cover rounded border" />
                                    <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                        <Eye className="w-3 h-3" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Convocatoria */}
                    <div>
                        <Label htmlFor="convocatoria" className="flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Convocatoria del Evento *
                        </Label>
                        <div className="mt-2">
                            <input
                                id="convocatoria"
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => handleFileChange('convocatoria', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX hasta 5MB</p>
                            {errors.convocatoria && <p className="text-red-500 text-sm mt-1">{errors.convocatoria}</p>}
                        </div>

                        {getExistingFiles('convocatoria').map((file) => (
                            <div key={file.id} className="mt-2 p-2 bg-gray-50 rounded flex items-center justify-between">
                                <span className="text-sm">{file.original_name}</span>
                                <Button variant="outline" size="sm" asChild>
                                    <a href={file.file_url} target="_blank" rel="noopener noreferrer">
                                        <Eye className="w-4 h-4 mr-1" />
                                        Ver
                                    </a>
                                </Button>
                            </div>
                        ))}
                    </div>

                    {/* Imagen del Evento */}
                    <div>
                        <Label htmlFor="event_image" className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            Imagen Principal del Evento
                        </Label>
                        <div className="mt-2">
                            <input
                                id="event_image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileChange('event_image', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">JPG, PNG hasta 2MB</p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3">
                            {previews.event_image?.map((preview, index) => (
                                <div key={index} className="relative">
                                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded border" />
                                    <button
                                        type="button"
                                        onClick={() => removeFile('event_image')}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {getExistingFiles('event_image').map((file) => (
                                <div key={file.id} className="relative">
                                    <img src={file.file_url} alt="Existing" className="w-20 h-20 object-cover rounded border" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Diseños de Playera */}
                    <div>
                        <Label htmlFor="shirt_design" className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            Diseños de Playera
                        </Label>
                        <div className="mt-2">
                            <input
                                id="shirt_design"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => handleFileChange('shirt_design', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">Múltiples archivos JPG, PNG hasta 2MB cada uno</p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3">
                            {previews.shirt_design?.map((preview, index) => (
                                <div key={index} className="relative">
                                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded border" />
                                    <button
                                        type="button"
                                        onClick={() => removeFile('shirt_design', index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {getExistingFiles('shirt_design').map((file) => (
                                <div key={file.id} className="relative">
                                    <img src={file.file_url} alt="Existing" className="w-20 h-20 object-cover rounded border" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Diseños de Medallas */}
                    <div>
                        <Label htmlFor="medal_design" className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            Diseños de Medallas
                        </Label>
                        <div className="mt-2">
                            <input
                                id="medal_design"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => handleFileChange('medal_design', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">Múltiples archivos JPG, PNG hasta 2MB cada uno</p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3">
                            {previews.medal_design?.map((preview, index) => (
                                <div key={index} className="relative">
                                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded border" />
                                    <button
                                        type="button"
                                        onClick={() => removeFile('medal_design', index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {getExistingFiles('medal_design').map((file) => (
                                <div key={file.id} className="relative">
                                    <img src={file.file_url} alt="Existing" className="w-20 h-20 object-cover rounded border" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Diseños Promocionales */}
                    <div>
                        <Label htmlFor="promotional_design" className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            Otros Diseños Promocionales
                        </Label>
                        <div className="mt-2">
                            <input
                                id="promotional_design"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => handleFileChange('promotional_design', e.target.files)}
                                className="cursor-pointer block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            <p className="text-sm text-gray-500 mt-1">Múltiples archivos JPG, PNG hasta 2MB cada uno</p>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3">
                            {previews.promotional_design?.map((preview, index) => (
                                <div key={index} className="relative">
                                    <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded border" />
                                    <button
                                        type="button"
                                        onClick={() => removeFile('promotional_design', index)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            {getExistingFiles('promotional_design').map((file) => (
                                <div key={file.id} className="relative">
                                    <img src={file.file_url} alt="Existing" className="w-20 h-20 object-cover rounded border" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {!event && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800">
                                Debe guardar la información general primero antes de subir archivos.
                            </p>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <Submit type="submit" processing={processing} disabled={processing || !event}>
                            <Save className="w-4 h-4" />
                            Guardar Archivos
                        </Submit>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
