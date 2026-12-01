// @ts-nocheck
import { Icon } from '@/components/ui/icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lottie } from '@/components/app/lottie';
import { 
    AlertTriangle, 
    Zap, 
    Target, 
    MapPin, 
    Calendar, 
    Award, 
    Star, 
    ArrowRight 
} from 'lucide-react';

export const Conditions = () => {
    return (
        <section className="py-16 bg-gradient-to-br from-orange-50 via-white to-red-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mb-6">
                        <Icon iconNode={AlertTriangle} className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Condiciones de Participación
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Las reglas que aseguran una experiencia deportiva segura y justa para todos
                    </p>
                </div>

                {/* Timeline de condiciones */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="relative">
                        {/* Línea central */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-400 to-red-400"></div>
                        
                        {/* Condición 1 */}
                        <div className="flex items-center mb-8">
                            <div className="w-1/2 pr-8 text-right">
                                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-end gap-3">
                                            <CardTitle className="text-lg text-gray-800">Edad Mínima</CardTitle>
                                            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                                                <Icon iconNode={Target} className="w-5 h-5 text-white" />
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                            <div className="w-1/2 pl-8"></div>
                        </div>

                        {/* Condición 2 */}
                        <div className="flex items-center mb-8">
                            <div className="w-1/2 pr-8"></div>
                            <div className="w-4 h-4 bg-red-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                            <div className="w-1/2 pl-8">
                                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                                                <Icon iconNode={Zap} className="w-5 h-5 text-white" />
                                            </div>
                                            <CardTitle className="text-lg text-gray-800">Estado Físico</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Condición 3 */}
                        <div className="flex items-center mb-8">
                            <div className="w-1/2 pr-8 text-right">
                                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-end gap-3">
                                            <CardTitle className="text-lg text-gray-800">Ubicación</CardTitle>
                                            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                                                <Icon iconNode={MapPin} className="w-5 h-5 text-white" />
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                            <div className="w-1/2 pl-8"></div>
                        </div>

                        {/* Condición 4 */}
                        <div className="flex items-center mb-8">
                            <div className="w-1/2 pr-8"></div>
                            <div className="w-4 h-4 bg-red-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                            <div className="w-1/2 pl-8">
                                <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                                                <Icon iconNode={Calendar} className="w-5 h-5 text-white" />
                                            </div>
                                            <CardTitle className="text-lg text-gray-800">Fechas Límite</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-gray-600 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Condiciones adicionales en grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl border border-blue-200">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon iconNode={Award} className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Premios</h3>
                        <p className="text-gray-600 text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                        </p>
                    </div>

                    <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl border border-green-200">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon iconNode={Star} className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Calificación</h3>
                        <p className="text-gray-600 text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud.
                        </p>
                    </div>

                    <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl border border-purple-200">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon iconNode={ArrowRight} className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Proceso</h3>
                        <p className="text-gray-600 text-sm">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-100 to-red-100 px-8 py-4 rounded-full border border-orange-200">
                        <Icon iconNode={AlertTriangle} className="w-6 h-6 text-orange-600" />
                        <span className="text-orange-800 font-medium">
                            Lee detenidamente todas las condiciones antes de participar
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex justify-center items-center">
                <Lottie size={200} />
            </div>
        </section>
    );
}