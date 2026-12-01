// @ts-nocheck
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Target, Edit, Save, X } from 'lucide-react';

import type { Event } from '@/types';
import { Submit, Toast } from '@/components/app/ui';

interface Category {
    id?: number;
    name: string;
    category: string;
    branch: string;
    distance: string;
    description: string;
}

interface Props {
    event?: Event;
    categories: Array<{ value: string, label: string }>;
    branches: Array<{ value: string, label: string }>;
}

export const CategoriesTab = ({ event, categories, branches }: Props) => {

    const [newCategories, setNewCategories] = useState<Category[]>([
        { name: '', category: '', branch: '', distance: '', description: '' }
    ]);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [showNewCategoryForm, setShowNewCategoryForm] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const addCategory = () => {
        setShowNewCategoryForm(true);
        setNewCategories([{ name: '', category: '', branch: '', distance: '', description: '' }]);
    };

    const removeCategory = (index: number) => {
        if (newCategories.length > 1) {
            const filtered = newCategories.filter((_, i) => i !== index);
            setNewCategories(filtered);
        }
    };

    const updateCategory = (index: number, field: keyof Category, value: string) => {
        const updated = [...newCategories];
        updated[index] = { ...updated[index], [field]: value };
        setNewCategories(updated);
    };

    const updateEditingCategory = (field: keyof Category, value: string) => {
        if (editingCategory) {
            setEditingCategory({ ...editingCategory, [field]: value });
        }
    };

    const startEditing = (category: { id: number; name: string; category: 'virtual' | 'infantil' | 'juvenil' | 'libre' | 'master' | 'veterano' | 'capacidades_diferentes' | 'recreativa' | null; branch: 'varonil' | 'femenil' | 'mixto' | null; distance: number | null; description: string | null }) => {
        setEditingCategory({
            id: category.id,
            name: category.name,
            category: category.category || '',
            branch: category.branch || '',
            distance: category.distance ? category.distance.toString() : '',
            description: category.description || ''
        });
        setShowNewCategoryForm(false);
    };

    const cancelEditing = () => {
        setEditingCategory(null);
        setErrors({});
    };

    const cancelNewCategory = () => {
        setShowNewCategoryForm(false);
        setNewCategories([{ name: '', category: '', branch: '', distance: '', description: '' }]);
        setErrors({});
    };

    const handleSubmitNewCategories = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event) {
            Toast.error('Debe guardar la información general primero');
            return;
        }

        // Validate categories
        const validCategories = newCategories.filter(cat =>
            cat.name.trim() !== '' &&
            cat.category !== '' &&
            cat.branch !== '' &&
            cat.distance.trim() !== ''
        );

        if (validCategories.length === 0) {
            Toast.error('Debe agregar al menos una categoría válida.');
            return;
        }

        const formData = new FormData();
        validCategories.forEach((category, index) => {
            formData.append(`distances[${index}][name]`, category.name);
            formData.append(`distances[${index}][category]`, category.category);
            formData.append(`distances[${index}][branch]`, category.branch);
            formData.append(`distances[${index}][distance]`, category.distance);
            formData.append(`distances[${index}][description]`, category.description);
        });

        setProcessing(true);

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            forceFormData: true,
            onSuccess: () => {
                // Reset form
                setNewCategories([{ name: '', category: '', branch: '', distance: '', description: '' }]);
                setShowNewCategoryForm(false);
                Toast.success('Categorías guardadas correctamente');
                setProcessing(false);
            },
            onError: (e) => {
                Toast.error('Error al guardar las categorías');
                setErrors(e);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    const handleSubmitEditCategory = (e: React.FormEvent) => {
        e.preventDefault();

        if (!event || !editingCategory) {
            Toast.error('Error: No se puede editar la categoría');
            return;
        }

        // Validate category
        if (!editingCategory.name.trim() || !editingCategory.category || !editingCategory.branch || !editingCategory.distance.trim()) {
            Toast.error('Debe completar todos los campos obligatorios');
            return;
        }

        const formData = new FormData();
        formData.append('name', editingCategory.name);
        formData.append('category', editingCategory.category);
        formData.append('branch', editingCategory.branch);
        formData.append('distance', editingCategory.distance);
        formData.append('description', editingCategory.description);

        // Debug: ver qué datos se están enviando
        console.log('Datos a enviar:', {
            name: editingCategory.name,
            category: editingCategory.category,
            branch: editingCategory.branch,
            distance: editingCategory.distance,
            description: editingCategory.description
        });

        setProcessing(true);

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            forceFormData: true,
            onSuccess: () => {
                Toast.success('Categoría actualizada correctamente');
                setEditingCategory(null);
                setProcessing(false);
            },
            onError: (e) => {
                Toast.error('Error al actualizar la categoría');
                setErrors(e);
                setProcessing(false);
                console.log(e)
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    const handleSubmitDeleteCategory = (categoryId: number) => {

        if (!confirm('¿Estás seguro de querer eliminar esta categoría?')) {
            return;
        }

        if (!event || !categoryId) {
            Toast.error('Error: No se puede eliminar la categoría');
            return;
        }

        ((options) => { options?.onFinish?.(); options?.onSuccess?.(); })({
            onSuccess: () => {
                Toast.success('Categoría eliminada correctamente');
                setProcessing(false);
            },
            onError: (e) => {
                Toast.error('Error al eliminar la categoría');
                setErrors(e);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    const getCategoryIcon = (categoryValue: string) => {
        switch (categoryValue) {
            case 'infantil': return '👶';
            case 'juvenil': return '🧒';
            case 'libre': return '🏃';
            case 'master': return '👨';
            case 'veterano': return '👴';
            case 'capacidades_diferentes': return '♿';
            case 'recreativa': return '🎯';
            case 'virtual': return '💻';
            default: return '🏃';
        }
    };

    const getBranchIcon = (branchValue: string) => {
        switch (branchValue) {
            case 'varonil': return '👨';
            case 'femenil': return '👩';
            case 'mixto': return '👥';
            default: return '👤';
        }
    };

    const hasExistingCategories = event?.event_distances && event.event_distances.length > 0;

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Categorías del Evento
                </CardTitle>
                <CardDescription>
                    Configure las categorías, ramas y distancias para el evento. Debe agregar al menos una categoría.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {/* Categorías existentes */}
                {hasExistingCategories && (
                    <div className="mb-6">
                        <h4 className="font-medium mb-4">Categorías Actuales</h4>
                        <div className="space-y-3">
                            {event.event_distances.map((distance) => (
                                <div key={distance.id} className="border rounded-lg p-4 bg-gray-50">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{getCategoryIcon(distance.category || '')}</span>
                                                <div>
                                                    <h5 className="font-medium">{distance.name}</h5>
                                                    <p className="text-sm text-gray-600">{distance.category}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg">{getBranchIcon(distance.branch || '')}</span>
                                            <span className="text-sm">{distance.branch}</span>
                                        </div>
                                        <div className="text-center">
                                            <span className="font-semibold text-blue-600">
                                                {distance.distance} km
                                            </span>
                                        </div>
                                        <div className="text-right space-x-3">
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                className="cursor-pointer"
                                                onClick={() => handleSubmitDeleteCategory(distance.id)}
                                                disabled={editingCategory !== null}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="cursor-pointer"
                                                onClick={() => startEditing(distance)}
                                                disabled={editingCategory !== null}
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                    {distance.description && (
                                        <p className="text-sm text-gray-600 mt-2">{distance.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Formulario de edición */}
                {editingCategory && (
                    <div className="mb-6">
                        <div className="border-2 border-blue-300 rounded-lg p-4 bg-blue-50">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-medium text-blue-900">Editando Distancia</h4>
                                <Button
                                    type="button"
                                    onClick={cancelEditing}
                                    variant="outline"
                                    size="sm"
                                    className="text-blue-600 hover:text-blue-700"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancelar
                                </Button>
                            </div>

                            <form onSubmit={handleSubmitEditCategory} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {/* Nombre personalizado */}
                                    <div className="grid space-y-2">
                                        <Label htmlFor="edit-category-name">
                                            Nombre de la Categoría *
                                        </Label>
                                        <Input
                                            id="edit-category-name"
                                            type="text"
                                            value={editingCategory.name}
                                            onChange={(e) => updateEditingCategory('name', e.target.value)}
                                            placeholder="Ej: Juvenil Varonil 5K"
                                        />
                                    </div>

                                    {/* Categoría predefinida */}
                                    <div className="grid space-y-2">
                                        <Label htmlFor="edit-category-type">
                                            Categoría *
                                        </Label>
                                        <Select
                                            value={editingCategory.category}
                                            onValueChange={(value) => updateEditingCategory('category', value)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar categoría" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map((cat) => (
                                                    <SelectItem key={cat.value} value={cat.value}>
                                                        <div className="flex items-center gap-2">
                                                            <span>{getCategoryIcon(cat.value)}</span>
                                                            <span>{cat.label}</span>
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {/* Rama */}
                                    <div className="grid space-y-2">
                                        <Label htmlFor="edit-category-branch">
                                            Rama *
                                        </Label>
                                        <Select
                                            value={editingCategory.branch}
                                            onValueChange={(value) => updateEditingCategory('branch', value)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar rama" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {branches.map((branch) => (
                                                    <SelectItem key={branch.value} value={branch.value}>
                                                        <div className="flex items-center gap-2">
                                                            <span>{getBranchIcon(branch.value)}</span>
                                                            <span>{branch.label}</span>
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {/* Distancia */}
                                    <div className="grid space-y-2">
                                        <Label htmlFor="edit-category-distance">
                                            Distancia (km) *
                                        </Label>
                                        <Input
                                            id="edit-category-distance"
                                            type="number"
                                            step="0.1"
                                            min="0.1"
                                            value={editingCategory.distance}
                                            onChange={(e) => updateEditingCategory('distance', e.target.value)}
                                            placeholder="Ej: 5.0, 10.0, 21.1"
                                        />
                                    </div>
                                </div>

                                {/* Descripción */}
                                <div className="grid space-y-2">
                                    <Label htmlFor="edit-category-description">
                                        Descripción (Opcional)
                                    </Label>
                                    <Textarea
                                        id="edit-category-description"
                                        value={editingCategory.description}
                                        onChange={(e) => updateEditingCategory('description', e.target.value)}
                                        placeholder="Descripción adicional de la categoría..."
                                        rows={4}
                                    />
                                </div>

                                {/* Preview de la categoría */}
                                {editingCategory.name && editingCategory.category && editingCategory.branch && editingCategory.distance && (
                                    <div className="p-3 bg-blue-100 rounded-lg border-l-4 border-blue-500">
                                        <div className="flex items-center gap-3">
                                            <span className="text-lg">{getCategoryIcon(editingCategory.category)}</span>
                                            <span className="text-lg">{getBranchIcon(editingCategory.branch)}</span>
                                            <div>
                                                <h6 className="font-semibold text-blue-900">{editingCategory.name}</h6>
                                                <p className="text-sm text-blue-700">
                                                    {categories.find(c => c.value === editingCategory.category)?.label} • {' '}
                                                    {branches.find(b => b.value === editingCategory.branch)?.label} • {' '}
                                                    {editingCategory.distance} km
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-end">
                                    <Submit type="submit" processing={processing} disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        Actualizar Distancia
                                    </Submit>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Botón para agregar nueva categoría */}
                {!showNewCategoryForm && !editingCategory && (
                    <div className="mb-6">
                        <Button
                            type="button"
                            onClick={addCategory}
                            variant="outline"
                            className="cursor-pointer"
                            disabled={!event}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Agregar Nueva Distancia
                        </Button>
                    </div>
                )}

                {/* Formulario para nuevas categorías */}
                {showNewCategoryForm && !editingCategory && (
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Agregar Nueva Distancia</h4>
                            <Button
                                type="button"
                                onClick={cancelNewCategory}
                                variant="outline"
                                size="sm"
                                className="text-gray-600 hover:text-gray-700"
                            >
                                <X className="w-4 h-4 mr-2" />
                                Cancelar
                            </Button>
                        </div>

                        <form onSubmit={handleSubmitNewCategories} className="space-y-6">
                            <div className="space-y-6">
                                {newCategories.map((category, index) => (
                                    <div key={index} className="border rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-4">
                                            <h5 className="font-medium">Distancia {index + 1}</h5>
                                            {newCategories.length > 1 && (
                                                <Button
                                                    type="button"
                                                    onClick={() => removeCategory(index)}
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-red-600 hover:text-red-700 cursor-pointer"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {/* Nombre personalizado */}
                                            <div className="grid space-y-2">
                                                <Label htmlFor={`category-name-${index}`}>
                                                    Nombre de la Distancia *
                                                </Label>
                                                <Input
                                                    id={`category-name-${index}`}
                                                    type="text"
                                                    value={category.name}
                                                    onChange={(e) => updateCategory(index, 'name', e.target.value)}
                                                    placeholder="Ej: Juvenil Varonil 5K"
                                                />
                                            </div>

                                            {/* Categoría predefinida */}
                                            <div className="grid space-y-2">
                                                <Label htmlFor={`category-type-${index}`}>
                                                    Categoría *
                                                </Label>
                                                <Select
                                                    value={category.category}
                                                    onValueChange={(value) => updateCategory(index, 'category', value)}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Seleccionar categoría" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {categories.map((cat) => (
                                                            <SelectItem key={cat.value} value={cat.value}>
                                                                <div className="flex items-center gap-2">
                                                                    <span>{getCategoryIcon(cat.value)}</span>
                                                                    <span>{cat.label}</span>
                                                                </div>
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>

                                            {/* Rama */}
                                            <div className="grid space-y-2">
                                                <Label htmlFor={`category-branch-${index}`}>
                                                    Rama *
                                                </Label>
                                                <Select
                                                    value={category.branch}
                                                    onValueChange={(value) => updateCategory(index, 'branch', value)}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Seleccionar rama" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {branches.map((branch) => (
                                                            <SelectItem key={branch.value} value={branch.value}>
                                                                <div className="flex items-center gap-2">
                                                                    <span>{getBranchIcon(branch.value)}</span>
                                                                    <span>{branch.label}</span>
                                                                </div>
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>

                                            {/* Distancia */}
                                            <div className="grid space-y-2">
                                                <Label htmlFor={`category-distance-${index}`}>
                                                    Distancia (km) *
                                                </Label>
                                                <Input
                                                    id={`category-distance-${index}`}
                                                    type="number"
                                                    step="0.1"
                                                    min="0.1"
                                                    value={category.distance}
                                                    onChange={(e) => updateCategory(index, 'distance', e.target.value)}
                                                    placeholder="Ej: 5.0, 10.0, 21.1"
                                                />
                                            </div>
                                        </div>

                                        {/* Descripción */}
                                        <div className="grid space-y-2 mt-6">
                                            <Label htmlFor={`category-description-${index}`}>
                                                Descripción (Opcional)
                                            </Label>
                                            <Textarea
                                                id={`category-description-${index}`}
                                                value={category.description}
                                                onChange={(e) => updateCategory(index, 'description', e.target.value)}
                                                placeholder="Descripción adicional de la categoría..."
                                                rows={4}
                                            />
                                        </div>

                                        {/* Preview de la categoría */}
                                        {category.name && category.category && category.branch && category.distance && (
                                            <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg">{getCategoryIcon(category.category)}</span>
                                                    <span className="text-lg">{getBranchIcon(category.branch)}</span>
                                                    <div>
                                                        <h6 className="font-semibold text-blue-900">{category.name}</h6>
                                                        <p className="text-sm text-blue-700">
                                                            {categories.find(c => c.value === category.category)?.label} • {' '}
                                                            {branches.find(b => b.value === category.branch)?.label} • {' '}
                                                            {category.distance} km
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end">
                                <Submit type="submit" processing={processing} disabled={processing || !event}>
                                    <Save className="w-4 h-4" />
                                    Guardar Categorías
                                </Submit>
                            </div>
                        </form>
                    </div>
                )}

                {!event && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                            Debe guardar la información general primero antes de agregar categorías.
                        </p>
                    </div>
                )}

                {/* Información sobre categorías */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Guía de Categorías</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
                        <div>
                            <h5 className="font-semibold mb-2">Categorías Disponibles:</h5>
                            <ul className="space-y-1">
                                <li>👶 Infantil - Menores de 12 años</li>
                                <li>🧒 Juvenil - 13 a 17 años</li>
                                <li>🏃 Libre - 18 a 39 años</li>
                                <li>👨 Máster - 40 a 49 años</li>
                                <li>👴 Veterano - 50 años en adelante</li>
                                <li>♿ Capacidades Diferentes</li>
                                <li>🎯 Recreativa - Sin competencia</li>
                                <li>💻 Virtual - Participación remota</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold mb-2">Ramas:</h5>
                            <ul className="space-y-1">
                                <li>👨 Varonil - Solo hombres</li>
                                <li>👩 Femenil - Solo mujeres</li>
                                <li>👥 Mixto - Ambos géneros</li>
                            </ul>
                            <h5 className="font-semibold mt-4 mb-2">Ejemplos de Distancias:</h5>
                            <ul className="space-y-1">
                                <li>• 5K, 10K, 21.1K (media maratón)</li>
                                <li>• 42.2K (maratón completo)</li>
                                <li>• 100m, 200m (atletismo)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {errors && Object.keys(errors).length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
                        <h4 className="font-medium text-red-900 mb-2">Errores de validación:</h4>
                        <ul className="text-sm text-red-800 space-y-1">
                            {Object.entries(errors).map(([key, message]) => (
                                <li key={key}>• {message}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
