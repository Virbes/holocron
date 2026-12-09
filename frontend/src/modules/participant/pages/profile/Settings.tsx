// @ts-nocheck
import { cn } from '@/lib/utils';
import { useState, useRef, type FormEventHandler } from 'react';
import { useQueryClient } from "@tanstack/react-query";
import { Head } from "@/components/Head";
import { useViewer } from "@/viewer";
import { useFields } from "@/hooks/useFields";
import { updateProfile } from "@/api/auth";
import { getToken } from "@/auth/session";
import { apiProblem } from "@/utils/fieldErrors";

import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from '@/components/ui/card';

import {
    User,
    Mail,
    MapPin,
    Camera,
    Trash2,
    Save,
    CheckCircle,
    LoaderCircle,
    X,
} from 'lucide-react';

import { OrganizerLayout } from '@/layouts/organizer/OrganizerLayout';  
import { Avatarx, Back, InputPhoneNumber } from '@/components/app/ui';
import { styles } from '@/../css';

import type { SharedData } from '@/types';

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

export default function Settings() {
    const { auth } = useViewer();
    const queryClient = useQueryClient();
    const [showSuccess, setShowSuccess] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data, setData, reset } = useFields({
        username: auth.user.username || '',
        firstname: auth.user.firstname || '',
        lastname: auth.user.lastname || '',
        email: auth.user.email || '',
        phone: auth.user.phone || '',
        address: auth.user.address || '',
        city: auth.user.city || '',
        state: auth.user.state || '',
        zip: auth.user.zip || '',
        country: auth.user.country || '',
        gender: auth.user.gender || 'male',
        photo: null as File | null,
        remove_photo: false as boolean,

        _method: 'PATCH',
    });

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            if (file.size > MAX_FILE_SIZE) {
                alert(`El archivo debe ser menor a ${MAX_FILE_SIZE / 1024 / 1024}MB`);
                return;
            }

            setData('photo', file);
            setData('remove_photo', false);

            // Crear preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setPhotoPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemovePhoto = () => {
        setData('remove_photo', true);
        setData('photo', null);
        setPhotoPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit: FormEventHandler = async (e) => {
        e.preventDefault();
        setShowSuccess(false);
        setFormError(null);
        setErrors({});

        if (!getToken()) {
            setFormError("Entra a tu cuenta para guardar el perfil.");
            return;
        }

        const text = (value: unknown) => (typeof value === "string" ? value : "");
        const body = new FormData();
        body.set("username", text(data.username));
        body.set("firstname", text(data.firstname));
        body.set("lastname", text(data.lastname));
        body.set("gender", text(data.gender));
        body.set("phone", text(data.phone));
        body.set("address", text(data.address));
        body.set("city", text(data.city));
        body.set("state", text(data.state));
        body.set("zip", text(data.zip));
        body.set("country", text(data.country));
        body.set("remove_photo", data.remove_photo ? "true" : "false");
        if (data.photo instanceof File) {
            body.set("photo", data.photo);
        }

        setProcessing(true);
        try {
            const user = await updateProfile(body);
            queryClient.setQueryData(["session"], user);
            setData("photo", null);
            setData("remove_photo", false);
            setPhotoPreview(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
            setShowSuccess(true);
        } catch (error) {
            const problem = apiProblem(error);
            setErrors(problem.fields);
            setFormError(
                problem.message
                ?? (Object.keys(problem.fields).length === 0 ? "No se pudo guardar el perfil." : null),
            );
        } finally {
            setProcessing(false);
        }
    };

    return (
        <OrganizerLayout>
            <Head title="Configuración del Perfil" />

            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">

                        <Back url={"/profile"} text="Regresar" />

                        <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-2">
                            Configuración del Perfil
                        </h1>
                        <p className="text-gray-600">
                            Actualiza tu información personal y configuración de cuenta
                        </p>
                    </div>

                    {formError && (
                        <Alert className="mb-6 border-red-200 bg-red-50">
                            <AlertDescription className="text-red-800">{formError}</AlertDescription>
                        </Alert>
                    )}

                    {showSuccess && (
                        <Alert className="mb-6 border-green-200 bg-green-50">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-800 flex justify-between items-start">
                                Tu perfil ha sido actualizado exitosamente.

                                <button
                                    className="text-green-800 cursor-pointer"
                                    onClick={() => setShowSuccess(false)}
                                >
                                    <X />
                                </button>
                            </AlertDescription>
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Sección de Foto de Perfil */}
                        <Card>
                            <CardHeader className="flex flex-row justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <Icon iconNode={Camera} className="w-5 h-5" />
                                    Foto de Perfil
                                </CardTitle>

                                <div className="grid space-y-2">
                                    <p className="text-sm text-gray-600">
                                        Formatos soportados: JPG, PNG, GIF, WEBP (máximo {MAX_FILE_SIZE / 1024 / 1024}MB)
                                    </p>
                                    {errors.photo && (
                                        <p className="text-sm text-red-600">{errors.photo}</p>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-center items-center gap-6">
                                    <div className="flex flex-col justify-center items-center gap-4">
                                        <Avatarx
                                            className="rounded-full w-44 h-44 shadow-lg border-2 border-gray-200"
                                            src={photoPreview || (!data.remove_photo && auth.user.photo_url) || ''}
                                            alt={auth.user.firstname}
                                            fallback={auth.user.firstname || 'H'}
                                        />

                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => fileInputRef.current?.click()}
                                            >
                                                <Icon iconNode={Camera} className="w-4 h-4 mr-2" />
                                                Cambiar Foto
                                            </Button>

                                            {(photoPreview || auth.user.photo_url) && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={handleRemovePhoto}
                                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                >
                                                    <Icon iconNode={Trash2} className="w-4 h-4 mr-2" />
                                                    Eliminar
                                                </Button>
                                            )}
                                        </div>
                                    </div>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoChange}
                                        className="hidden"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Información Personal */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Icon iconNode={User} className="w-5 h-5" />
                                    Información Personal
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="grid space-y-2">
                                        <Label htmlFor="username">Nombre de Usuario *</Label>
                                        <Input
                                            required
                                            id="username"
                                            value={data.username}
                                            onChange={(e) => setData('username', e.target.value)}
                                            placeholder="Tu nombre de usuario"
                                            className={cn(errors.username && styles.invalidInput)}
                                        />
                                    </div>

                                    <div className="grid space-y-2">
                                        <Label htmlFor="gender">Género</Label>
                                        <Select value={data.gender} onValueChange={(value: 'male' | 'female') => setData('gender', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="male">Masculino</SelectItem>
                                                <SelectItem value="female">Femenino</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.gender && (
                                            <p className="text-sm text-red-600">{errors.gender}</p>
                                        )}
                                    </div>

                                    <div className="grid space-y-2">
                                        <Label htmlFor="firstname">Nombre *</Label>
                                        <Input
                                            required
                                            id="firstname"
                                            value={data.firstname}
                                            onChange={(e) => setData('firstname', e.target.value)}
                                            placeholder="Tu nombre"
                                        />
                                        {errors.firstname && (
                                            <p className="text-sm text-red-600">{errors.firstname}</p>
                                        )}
                                    </div>

                                    <div className="grid space-y-2">
                                        <Label htmlFor="lastname">Apellido *</Label>
                                        <Input
                                            required
                                            id="lastname"
                                            value={data.lastname}
                                            onChange={(e) => setData('lastname', e.target.value)}
                                            placeholder="Tu apellido"
                                        />
                                        {errors.lastname && (
                                            <p className="text-sm text-red-600">{errors.lastname}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Información de Contacto */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Icon iconNode={Mail} className="w-5 h-5" />
                                    Información de Contacto
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="grid space-y-2">
                                        <Label htmlFor="email">Correo Electrónico *</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="tu@email.com"
                                            className={cn(errors.email && styles.invalidInput)}
                                            disabled
                                        />
                                        {errors.email && (
                                            <p className="text-sm text-red-600">{errors.email}</p>
                                        )}
                                    </div>

                                    <div className="grid space-y-2">
                                        <Label htmlFor="phone">Teléfono</Label>
                                        <InputPhoneNumber
                                            value={data.phone as string}
                                            onChange={(value) => setData('phone', value as string)}
                                            placeholder="Número de teléfono"
                                            className={cn(errors.phone && styles.invalidInput)}
                                        />
                                        {errors.phone && (
                                            <p className="text-sm text-red-600">{errors.phone}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Dirección */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Icon iconNode={MapPin} className="w-5 h-5" />
                                    Dirección
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid space-y-2">
                                        <Label htmlFor="address">Dirección</Label>
                                        <Input
                                            id="address"
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                            placeholder="123 Calle Principal"
                                        />
                                        {errors.address && (
                                            <p className="text-sm text-red-600">{errors.address}</p>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className="grid space-y-2">
                                            <Label htmlFor="city">Ciudad</Label>
                                            <Input
                                                id="city"
                                                value={data.city}
                                                onChange={(e) => setData('city', e.target.value)}
                                                placeholder="Ciudad"
                                            />
                                            {errors.city && (
                                                <p className="text-sm text-red-600">{errors.city}</p>
                                            )}
                                        </div>

                                        <div className="grid space-y-2">
                                            <Label htmlFor="state">Estado/Provincia</Label>
                                            <Input
                                                id="state"
                                                value={data.state}
                                                onChange={(e) => setData('state', e.target.value)}
                                                placeholder="Estado"
                                            />
                                            {errors.state && (
                                                <p className="text-sm text-red-600">{errors.state}</p>
                                            )}
                                        </div>

                                        <div className="grid space-y-2">
                                            <Label htmlFor="zip">Código Postal</Label>
                                            <Input
                                                id="zip"
                                                value={data.zip}
                                                onChange={(e) => setData('zip', e.target.value)}
                                                placeholder="12345"
                                            />
                                            {errors.zip && (
                                                <p className="text-sm text-red-600">{errors.zip}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid space-y-2">
                                        <Label htmlFor="country">País</Label>
                                        <Input
                                            id="country"
                                            value={data.country}
                                            onChange={(e) => setData('country', e.target.value)}
                                            placeholder="País"
                                        />
                                        {errors.country && (
                                            <p className="text-sm text-red-600">{errors.country}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Botones de Acción */}
                        <div className="flex justify-end gap-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => reset()}
                                disabled={processing}
                            >
                                Cancelar
                            </Button>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-gradient-to-r from-indigo-950 to-slate-800 hover:from-gray-700 hover:to-slate-700 cursor-pointer"
                            >
                                {processing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Icon iconNode={Save} className="w-4 h-4 mr-2" />}
                                {processing ? 'Guardando ...' : 'Guardar Cambios'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </OrganizerLayout>
    );
}