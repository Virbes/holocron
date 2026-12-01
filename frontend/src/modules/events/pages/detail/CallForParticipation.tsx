// @ts-nocheck
import { Head } from "@/components/Head";
import PublicLayout from '@/layouts/public/PublicLayout';
import ParticipantLayout from '@/layouts/participant/ParticipantLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Target, CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface Props {
    layout: 'public' | 'participant';
}

// Simulación de contenido HTML/Markdown que vendría de la BD
const mockHtmlContent = `
<div class="call-for-participation">
    <div class="hero-section">
        <h2>🏃‍♂️ ¡Únete a la Aventura del Año!</h2>
        <p class="subtitle">Trail Running Sierra de Guadarrama 2025</p>
    </div>

    <div class="event-overview">
        <h3>📋 Descripción General</h3>
        <p>Te invitamos a participar en una de las carreras de montaña más desafiantes y emocionantes de la península. 
        El <strong>Trail Running Sierra de Guadarrama 2025</strong> combina paisajes espectaculares, 
        senderos técnicos y una experiencia única en la naturaleza.</p>
        
        <p>Esta edición especial celebra el <em>10º aniversario</em> de la carrera y promete ser 
        la más memorable hasta la fecha, con nuevas rutas, mejor organización y premios increíbles.</p>
    </div>

    <div class="key-details">
        <h3>🎯 Información Clave</h3>
        <ul>
            <li><strong>Fecha:</strong> 15 de Septiembre de 2025</li>
            <li><strong>Hora de Salida:</strong> 8:00 AM</li>
            <li><strong>Lugar de Salida:</strong> Centro de Visitantes del Parque Nacional</li>
            <li><strong>Distancia Total:</strong> 42.2 km (Maratón de Montaña)</li>
            <li><strong>Desnivel Acumulado:</strong> +2,450 metros</li>
            <li><strong>Límite de Tiempo:</strong> 8 horas</li>
        </ul>
    </div>

    <div class="categories">
        <h3>🏆 Categorías Disponibles</h3>
        <div class="category-grid">
            <div class="category-card elite">
                <h4>🥇 Élite</h4>
                <p>Atletas experimentados con tiempos de maratón inferiores a 3:30</p>
                <span class="prize">Premio: €1,500 + Trofeo</span>
            </div>
            <div class="category-card master">
                <h4>🥈 Master (40+)</h4>
                <p>Corredores veteranos con experiencia en trail running</p>
                <span class="prize">Premio: €800 + Medalla</span>
            </div>
            <div class="category-card recreational">
                <h4>🥉 Recreativo</h4>
                <p>Para todos los amantes de la montaña y el deporte</p>
                <span class="prize">Premio: €300 + Diploma</span>
            </div>
        </div>
    </div>

    <div class="route-description">
        <h3>🗺️ Descripción de la Ruta</h3>
        <p>La ruta comienza en el <strong>Centro de Visitantes</strong> y asciende gradualmente hacia 
        el <em>Puerto de Navacerrada</em> a través de senderos bien marcados. Desde allí, 
        los participantes se adentrarán en el corazón de la sierra, pasando por:</p>
        
        <ol>
            <li><strong>Mirador de la Barranca</strong> - Vistas panorámicas del valle</li>
            <li><strong>Refugio de la Fuenfría</strong> - Punto de avituallamiento principal</li>
            <li><strong>Pico de Peñalara</strong> - Punto más alto de la ruta (2,428m)</li>
            <li><strong>Laguna de Peñalara</strong> - Descenso técnico por la cara norte</li>
            <li><strong>Valle de la Fuenfría</strong> - Últimos kilómetros de descenso</li>
        </ol>
    </div>

    <div class="requirements">
        <h3>📋 Requisitos de Participación</h3>
        <div class="requirements-grid">
            <div class="requirement mandatory">
                <h4>✅ Obligatorio</h4>
                <ul>
                    <li>Certificado médico deportivo vigente</li>
                    <li>Seguro de accidentes deportivos</li>
                    <li>Equipamiento mínimo de seguridad</li>
                    <li>Edad mínima: 18 años</li>
                </ul>
            </div>
            <div class="requirement recommended">
                <h4>💡 Recomendado</h4>
                <ul>
                    <li>Experiencia previa en trail running</li>
                    <li>Entrenamiento específico de montaña</li>
                    <li>Conocimiento de primeros auxilios</li>
                    <li>Equipamiento técnico avanzado</li>
                </ul>
            </div>
        </div>
    </div>

    <div class="safety-info">
        <h3>🛡️ Información de Seguridad</h3>
        <div class="safety-alert">
            <p><strong>⚠️ Importante:</strong> Esta es una carrera de montaña que presenta riesgos inherentes. 
            Todos los participantes deben estar conscientes de los peligros y seguir estrictamente 
            las instrucciones de los organizadores y voluntarios.</p>
        </div>
        
        <h4>Medidas de Seguridad Implementadas:</h4>
        <ul>
            <li>Puntos de control cada 5-7 km</li>
            <li>Personal médico en puntos estratégicos</li>
            <li>Sistema de tracking GPS obligatorio</li>
            <li>Comunicación por radio en toda la ruta</li>
            <li>Plan de evacuación de emergencia</li>
        </ul>
    </div>

    <div class="registration">
        <h3>📝 Proceso de Inscripción</h3>
        <p>Las inscripciones se abrirán el <strong>1 de Marzo de 2025</strong> y se cerrarán 
        el <strong>31 de Agosto de 2025</strong> o cuando se complete el cupo máximo de 500 participantes.</p>
        
        <div class="registration-steps">
            <div class="step">
                <span class="step-number">1</span>
                <p>Completar formulario online con datos personales</p>
            </div>
            <div class="step">
                <span class="step-number">2</span>
                <p>Subir documentación requerida (certificado médico, seguro)</p>
            </div>
            <div class="step">
                <span class="step-number">3</span>
                <p>Realizar pago de inscripción (€45)</p>
            </div>
            <div class="step">
                <span class="step-number">4</span>
                <p>Recibir confirmación y número de dorsal</p>
            </div>
        </div>
    </div>

    <div class="contact-info">
        <h3>📞 Información de Contacto</h3>
        <p>Para más información sobre la carrera, inscripciones o cualquier consulta:</p>
        
        <div class="contact-details">
            <p><strong>📧 Email:</strong> info@trailguadarrama2025.com</p>
            <p><strong>📱 Teléfono:</strong> +34 600 123 456</p>
            <p><strong>🌐 Web:</strong> www.trailguadarrama2025.com</p>
            <p><strong>📱 WhatsApp:</strong> +34 600 123 457</p>
        </div>
        
        <p class="note"><em>Horario de atención: Lunes a Viernes de 9:00 AM a 6:00 PM</em></p>
    </div>

    <div class="footer-note">
        <p><strong>🏔️ ¡No te pierdas esta increíble experiencia en la montaña!</strong></p>
        <p>Únete a cientos de corredores que ya han confirmado su participación. 
        Las plazas son limitadas y se agotan rápidamente.</p>
    </div>
</div>
`;

export default function CallForParticipation({ layout }: Props) {
    // Función para renderizar HTML de forma segura
    const createMarkup = (htmlContent: string) => {
        return { __html: htmlContent };
    };

    const Layout = layout === 'public' ? PublicLayout : ParticipantLayout;

    return (
        <Layout>
            <Head title="Convocatoria de Participación - Trail Running 2025" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800 border-blue-200">
                            Convocatoria Oficial
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-4">
                            Convocatoria de Participación
                        </h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Trail Running Sierra de Guadarrama 2025
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 mt-6">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Calendar className="w-5 h-5" />
                                <span>15 Septiembre 2025</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <MapPin className="w-5 h-5" />
                                <span>Sierra de Guadarrama</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Users className="w-5 h-5" />
                                <span>500 Participantes</span>
                            </div>
                        </div>
                    </div>

                    {/* Contenido Principal */}
                    <div className="w-6/12 mx-auto">
                        <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
                            <CardHeader className="text-center border-b border-slate-100 pb-2">
                                <CardTitle className="text-2xl text-slate-800">
                                    Documento Oficial de Convocatoria
                                </CardTitle>
                                <p className="text-slate-600 mt-2">
                                    Este documento contiene toda la información necesaria para participar en el evento
                                </p>
                            </CardHeader>
                            <CardContent className="p-8">
                                {/* Renderizado del contenido HTML simulado */}
                                <div
                                    className="call-for-participation prose prose-slate max-w-none"
                                    dangerouslySetInnerHTML={createMarkup(mockHtmlContent)}
                                />
                            </CardContent>
                        </Card>

                        {/* Información Adicional */}
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                                <CardContent className="p-6 text-center">
                                    <Info className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Información</h3>
                                    <p className="text-blue-700 text-sm">
                                        Lee detenidamente toda la convocatoria antes de inscribirte
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
                                <CardContent className="p-6 text-center">
                                    <AlertTriangle className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-yellow-800 mb-2">Requisitos</h3>
                                    <p className="text-yellow-700 text-sm">
                                        Asegúrate de cumplir con todos los requisitos obligatorios
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                                <CardContent className="p-6 text-center">
                                    <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-green-800 mb-2">Preparación</h3>
                                    <p className="text-green-700 text-sm">
                                        Entrena adecuadamente para disfrutar de la experiencia
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Call to Action */}
                        <div className="mt-12 text-center">
                            <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                                <CardContent className="p-8">
                                    <h2 className="text-3xl font-bold mb-4">¿Listo para la Aventura?</h2>
                                    <p className="text-xl text-blue-100 mb-6">
                                        Las inscripciones se abren el 1 de Marzo de 2025
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-4">
                                        <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3">
                                            <Target className="w-5 h-5 mr-2" />
                                            Más Información
                                        </Button>
                                        <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                                            <Calendar className="w-5 h-5 mr-2" />
                                            Recordatorio
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}