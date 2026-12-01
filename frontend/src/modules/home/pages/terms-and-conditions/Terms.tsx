// @ts-nocheck
import { Icon } from '@/components/ui/icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    FileText, 
    Users, 
    Shield, 
    Trophy, 
    Clock, 
    Heart, 
    Settings, 
    CheckCircle 
} from 'lucide-react';

export const Terms = () => {
    return (
        <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-green-50 mt-14">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-6">
                        <Icon iconNode={FileText} className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Términos de Servicio
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Conoce las reglas del juego que hacen posible tu aventura deportiva
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Término 1 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Users} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Participación</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Término 2 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Shield} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Seguridad</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Término 3 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Trophy} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Competición</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis nostrud exercitation ullamco laboris nisi ut aliquip.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Término 4 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Clock} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Horarios</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Término 5 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Heart} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Salud</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Término 6 */}
                    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center">
                                    <Icon iconNode={Settings} className="w-6 h-6 text-white" />
                                </div>
                                <CardTitle className="text-lg text-gray-800">Equipamiento</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-12 text-center">
                    <Badge variant="secondary" className="px-6 py-3 text-base bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 border-blue-200">
                        <Icon iconNode={CheckCircle} className="w-5 h-5 mr-2" />
                        Aceptar estos términos te permite acceder a todas nuestras funcionalidades
                    </Badge>
                </div>
            </div>
        </section>
    );
}