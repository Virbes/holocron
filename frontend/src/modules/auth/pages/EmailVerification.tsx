// @ts-nocheck
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, LoaderCircle, XCircle } from 'lucide-react';

import { verifyEmail } from '@/api/auth';
import { clearPendingEmail } from '@/auth/session';
import { Button } from '@/components/ui/button';
import { H1, H2 } from '@/components/app/ui/Typography';
import AuthWrapper from '../components/AuthWrapper';

export default function EmailVerification() {
    const [params] = useSearchParams();
    const token = params.get('token') ?? '';
    const [status, setStatus] = useState(token ? 'loading' : 'error');
    const [message, setMessage] = useState(
        token ? 'Estamos confirmando tu correo.' : 'El enlace no incluye un token de verificación.',
    );

    useEffect(() => {
        if (!token) return;
        let active = true;
        verifyEmail(token)
            .then(() => {
                if (!active) return;
                clearPendingEmail();
                setStatus('success');
                setMessage('Ya puedes iniciar sesión con tu correo y tu contraseña.');
            })
            .catch(() => {
                if (!active) return;
                setStatus('error');
                setMessage('No pudimos confirmar el correo con este enlace.');
            });
        return () => {
            active = false;
        };
    }, [token]);

    const isSuccess = status === 'success';
    const isLoading = status === 'loading';

    return (
        <AuthWrapper>
            <div className="card-register w-full max-w-md p-8 rounded-lg mt-4 mb-4">
                <div className="text-center mb-8">
                    <div className="flex flex-col items-center justify-center gap-4">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-100' : isLoading ? 'bg-blue-100' : 'bg-red-100'
                            }`}>
                            {isSuccess ? (
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            ) : isLoading ? (
                                <LoaderCircle className="w-8 h-8 text-blue-600 animate-spin" />
                            ) : (
                                <XCircle className="w-8 h-8 text-red-600" />
                            )}
                        </div>
                        <H1 className={`text-2xl font-bold ${isSuccess ? 'text-green-900' : isLoading ? 'text-gray-900' : 'text-red-900'
                            }`}>
                            {isSuccess ? '¡Cuenta verificada!' : isLoading ? 'Confirmando correo' : 'Error de verificación'}
                        </H1>
                    </div>
                    <H2 className="text-lg text-gray-600 mt-2">{message}</H2>
                </div>

                <div className="space-y-6">
                    {isSuccess ? (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <h3 className="font-semibold text-green-900 mb-2">¡Bienvenido!</h3>
                            <p className="text-green-800 text-sm">
                                Tu cuenta ha sido verificada exitosamente. Ya puedes iniciar sesión y disfrutar de todos los servicios.
                            </p>
                        </div>
                    ) : isLoading ? null : (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <h3 className="font-semibold text-red-900 mb-2">¿Qué pasó?</h3>
                            <ul className="text-red-800 text-sm space-y-1">
                                <li>• El enlace puede haber expirado</li>
                                <li>• El token puede ser inválido</li>
                                <li>• La cuenta ya puede estar verificada</li>
                            </ul>
                        </div>
                    )}

                    {!isLoading && (
                        <div className="space-y-3">
                            <Button asChild className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl">
                                <Link to={isSuccess ? '/login' : '/verification-notice'}>
                                    {isSuccess ? 'Ir al inicio de sesión' : 'Pedir otro enlace'}
                                </Link>
                            </Button>

                            <div className="text-center">
                                <Link to="/" className="text-gray-600 hover:text-gray-800 text-sm">
                                    Volver al inicio
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthWrapper>
    );
}
