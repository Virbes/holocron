// @ts-nocheck
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
            {/* Main Footer Content */}
            <div className="w-10/12 mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Logo and Company Info */}
                    <div className="lg:col-span-1">
                        <div className="mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">H</span>
                                </div>
                                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                    Holocron
                                </span>
                            </div>
                        </div>
                        
                        <p className="text-slate-300 mb-6 leading-relaxed">
                            Plataforma deportiva líder que conecta atletas, organiza eventos y celebra la pasión por el deporte. 
                            Únete a nuestra comunidad y alcanza tus metas.
                        </p>
                        
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-slate-300">
                                <Mail className="w-4 h-4 text-blue-400" />
                                <span>info@holocron.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-300">
                                <Phone className="w-4 h-4 text-blue-400" />
                                <span>+34 91 123 45 67</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-300">
                                <MapPin className="w-4 h-4 text-blue-400" />
                                <span>Comitán de Domínguez, Chiapas, México</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white">Enlaces Rápidos</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Inicio
                                </a>
                            </li>
                            <li>
                                <a href="/events" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Eventos
                                </a>
                            </li>
                            <li>
                                <a href="/results" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Resultados
                                </a>
                            </li>
                            <li>
                                <a href="/profile" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Mi Perfil
                                </a>
                            </li>
                            <li>
                                <a href="/about" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Sobre Nosotros
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Sports Categories */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white">Deportes</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/running" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Running
                                </a>
                            </li>
                            <li>
                                <a href="/cycling" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Ciclismo
                                </a>
                            </li>
                            <li>
                                <a href="/duatlon" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Duatlón
                                </a>
                            </li>
                            <li>
                                <a href="/triathlon" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Triatlón
                                </a>
                            </li>
                            <li>
                                <a href="/swimming" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Natación
                                </a>
                            </li>
                            <li>
                                <a href="/trail" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Trail Running
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support & Legal */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white">Soporte</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="/help" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Centro de Ayuda
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Contacto
                                </a>
                            </li>
                            <li>
                                <a href="/faq" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href={"/terms-and-conditions"} className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Términos y Condiciones
                                </a>
                            </li>
                            <li>
                                <a href="/privacy" className="text-slate-300 hover:text-blue-400 transition-colors duration-200">
                                    Política de Privacidad
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="mt-16 pt-8 border-t border-slate-700">
                    <div className="text-center">
                        <h3 className="text-xl font-semibold mb-4 text-white">Mantente Informado</h3>
                        <p className="text-slate-300 mb-6 max-w-md mx-auto">
                            Recibe las últimas noticias sobre eventos, resultados y actualizaciones de la plataforma.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Tu email"
                                className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105">
                                Suscribirse
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Social Media & Bottom Bar */}
            <div className="border-t border-slate-700">
                <div className="w-10/12 mx-auto px-4 py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        
                        {/* Social Media Icons */}
                        <div className="flex items-center gap-4">
                            <span className="text-slate-400 text-sm">Síguenos:</span>
                            <div className="flex gap-3">
                                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                    <Facebook className="w-5 h-5 text-slate-300 hover:text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                    <Twitter className="w-5 h-5 text-slate-300 hover:text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                    <Instagram className="w-5 h-5 text-slate-300 hover:text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                    <Linkedin className="w-5 h-5 text-slate-300 hover:text-white" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110">
                                    <Youtube className="w-5 h-5 text-slate-300 hover:text-white" />
                                </a>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="text-center md:text-right">
                            <p className="text-slate-400 text-sm">
                                © 2024 Holocron. Hecho con <Heart className="inline w-4 h-4 text-red-500 mx-1" /> por <span className="font-semibold">VIRSATO</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
