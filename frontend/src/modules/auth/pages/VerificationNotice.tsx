// @ts-nocheck
import { useState } from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { Mail, AlertTriangle, CheckCircle2Icon, AlertCircleIcon } from 'lucide-react';
import { resendVerification } from "@/api/auth";
import { pendingEmail, rememberPendingEmail } from "@/auth/session";
import { apiProblem } from "@/utils/fieldErrors";
import { InputAuth } from '@/components/app/ui';

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"

import { Button } from '@/components/ui/button';
import { H1, Paragraph, Span } from '@/components/app/ui/Typography';
import AuthWrapper from '../components/AuthWrapper';

interface VerificationNoticeProps {
    email: string;
}

function emailFromState(state: unknown): string {
    if (!state || typeof state !== 'object' || !('email' in state)) return '';
    const value = (state as { email?: unknown }).email;
    return typeof value === 'string' ? value : '';
}

export default function VerificationNotice({ email: emailProp = '' }: Partial<VerificationNoticeProps>) {
    const navigate = useNavigate();
    const location = useLocation();
    const initialEmail = emailProp || emailFromState(location.state) || pendingEmail();

    const [email, setEmail] = useState(initialEmail);
    const [isResendEmailVerification, setIsResendEmailVerification] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleResendEmailVerification = () => {
        const target = email.trim();
        if (!target) {
            setErrors({ email: 'escribe el correo con el que te registraste' });
            return;
        }
        setProcessing(true);
        setErrors({});
        rememberPendingEmail(target);
        resendVerification(target)
            .then(() => setIsResendEmailVerification(true))
            .catch((error: unknown) => {
                const problem = apiProblem(error);
                setErrors({ email: problem.message || 'no se pudo reenviar el correo' });
            })
            .finally(() => setProcessing(false));
    }

    return (
        <AuthWrapper>
            <div className="card-register w-full max-w-md p-8 rounded-lg mt-4 mb-4">

                <div className="text-center mb-8">
                    <div className="flex flex-col items-center justify-center gap-4">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                            <AlertTriangle className="w-8 h-8 text-blue-600" />
                        </div>
                        <H1 className="text-2xl font-bold text-gray-900">Verificación requerida</H1>
                    </div>
                    <Span className="text-sm mt-2">Confirma tu correo electrónico</Span>
                </div>

                <div className="space-y-6">

                    {isResendEmailVerification && (
                        <Alert>
                            <CheckCircle2Icon className="w-4 h-4" />
                            <AlertTitle className="text-green-700 font-bold">¡Correo de verificación reenviado!</AlertTitle>
                            <AlertDescription className="">
                                Hemos reenviado un correo de verificación a tu dirección de email
                            </AlertDescription>
                        </Alert>
                    )}

                    {errors.email && (
                        <Alert>
                            <AlertCircleIcon className="w-4 h-4" />
                            <AlertTitle className="text-red-700 font-bold">Error</AlertTitle>
                            <AlertDescription className="text-red-700">{errors.email}</AlertDescription>
                        </Alert>
                    )}

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                            <Mail className="w-5 h-5 text-yellow-600 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-yellow-900">Verifica tu cuenta</h3>
                                <p className="text-yellow-800 text-sm mt-1">
                                    Necesitas confirmar tu correo electrónico para continuar.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <Paragraph className="text-[13px] text-gray-500">
                            {email
                                ? <>Hemos enviado un correo de verificación a tu dirección de email <Span className="font-bold">{email}</Span>. Revisa tu bandeja de entrada y haz clic en el enlace para confirmar tu cuenta.</>
                                : 'Escribe el correo con el que te registraste para reenviar el enlace de confirmación.'}
                        </Paragraph>
                        {!initialEmail && (
                            <div className="mt-3">
                                <InputAuth
                                    type="email"
                                    autoComplete="email"
                                    placeholder="Correo electrónico"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    error={errors.email}
                                />
                            </div>
                        )}

                        <Paragraph className="text-[13px] text-gray-500 mt-4">
                            No me llegó el correo
                        </Paragraph>

                        <Button
                            size="sm"
                            type="button"
                            variant="link"
                            className="text-blue-600 font-bold text-xs p-0 m-0 cursor-pointer"

                            onClick={handleResendEmailVerification}
                            disabled={processing}
                        >
                            Reenviar correo de verificación
                        </Button>
                    </div>

                    <div className="space-y-3">
                        <Button
                            type="button"
                            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl cursor-pointer"

                            disabled={processing}
                            onClick={() => navigate('/login')}
                        >
                            Ir al inicio de sesión
                        </Button>

                        <div className="text-center">
                            <Button
                                size="sm"
                                type="button"
                                variant="link"
                                className="text-gray-600 hover:text-gray-800 text-sm underline cursor-pointer"

                                disabled={processing}
                                onClick={() => navigate('/')}
                            >
                                Volver al inicio
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthWrapper>
    );
} 