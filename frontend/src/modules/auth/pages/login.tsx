// @ts-nocheck
import { Eye, EyeOff, AlertTriangle, XCircle } from 'lucide-react';
import { type FormEventHandler, useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useViewer } from "@/viewer";
import { useFields } from "@/hooks/useFields";
import { loginAccount } from "@/api/auth";
import { rememberPendingEmail } from "@/auth/session";
import { apiProblem } from "@/utils/fieldErrors";

import { Button } from '@/components/ui/button';
import { InputAuth } from '@/components/app/ui';
import AuthWrapper from '../components/AuthWrapper';

import { H1, H2, Span } from '@/components/app/ui/Typography';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    canResetPassword: boolean;
}

export default function Login({ canResetPassword = true }: LoginProps) {

    const navigate = useNavigate();
    const { name, signIn } = useViewer();
    const [showPassword, setShowPassword] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [banner, setBanner] = useState<string | null>(null);

    const { data, setData, reset } = useFields<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});
        setBanner(null);
        loginAccount(data.email.trim(), data.password)
            .then((token) => {
                signIn(token.access_token, token.user);
                reset('password');
                navigate('/');
            })
            .catch((error: unknown) => {
                const problem = apiProblem(error);
                if (problem.code === 'email_not_verified') {
                    const email = problem.fields.email || data.email.trim();
                    rememberPendingEmail(email);
                    navigate('/verification-notice', { state: { email } });
                    return;
                }
                if (problem.status === 401) {
                    setErrors({ email: problem.message || 'credenciales' });
                    return;
                }
                if (Object.keys(problem.fields).length > 0) {
                    setErrors(problem.fields);
                    return;
                }
                setBanner(problem.message || 'No se pudo iniciar sesión.');
            })
            .finally(() => setProcessing(false));
    };

    // Función para obtener el mensaje de error apropiado
    const getErrorMessage = () => {
        // Error de autenticación (credenciales incorrectas)
        if (errors.email && !errors.password) {
            return {
                type: 'error',
                title: 'Credenciales incorrectas',
                message: 'El correo electrónico o la contraseña no son correctos. Verifica tus datos e intenta nuevamente.'
            };
        }

        // Error de contraseña específico
        if (errors.password && !errors.email) {
            return {
                type: 'error',
                title: 'Contraseña incorrecta',
                message: 'La contraseña ingresada no es válida. Verifica tu contraseña e intenta nuevamente.'
            };
        }

        // Error de rate limiting (demasiados intentos)
        if (errors.email && errors.email.includes('demasiados intentos')) {
            return {
                type: 'warning',
                title: 'Demasiados intentos',
                message: 'Has intentado iniciar sesión demasiadas veces. Espera unos minutos antes de intentar nuevamente.'
            };
        }

        // Error general de autenticación
        if (errors.email || errors.password) {
            return {
                type: 'error',
                title: 'Error de autenticación',
                message: 'No se pudo iniciar sesión. Verifica tus credenciales e intenta nuevamente.'
            };
        }

        return null;
    };

    const errorMessage = getErrorMessage();

    return (
        <AuthWrapper>
            {/* Login Section */}
            <div className="w-full max-w-md space-y-8">
                <div className="space-y-2">
                    <H1>
                        <Link to="/" className="text-2xl font-bold text-black">{name}</Link>
                    </H1>
                    <H2>Iniciar sesión</H2>
                </div>

                {banner && (
                    <div className="rounded-lg border p-4 bg-red-50 border-red-200">
                        <div className="flex items-start space-x-3">
                            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                                <h3 className="font-semibold text-sm text-red-900">No se pudo entrar</h3>
                                <p className="text-sm mt-1 text-red-800">{banner}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                    <div className={`rounded-lg border p-4 ${errorMessage.type === 'error'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-yellow-50 border-yellow-200'
                        }`}>
                        <div className="flex items-start space-x-3">
                            {errorMessage.type === 'error' ? (
                                <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                            ) : (
                                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            )}
                            <div className="flex-1">
                                <h3 className={`font-semibold text-sm ${errorMessage.type === 'error' ? 'text-red-900' : 'text-yellow-900'
                                    }`}>
                                    {errorMessage.title}
                                </h3>
                                <p className={`text-sm mt-1 ${errorMessage.type === 'error' ? 'text-red-800' : 'text-yellow-800'
                                    }`}>
                                    {errorMessage.message}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <InputAuth
                            type="text"
                            autoComplete="username"
                            placeholder="Usuario o correo electrónico"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            error={errors.email}
                        />
                    </div>

                    <div className="relative space-y-2">
                        <div className="relative">
                            <InputAuth
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Contraseña"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                error={errors.password}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700 cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>
                    </div>

                    <div>
                        {canResetPassword && (
                            <Link to="/forgot-password" className="ml-auto text-sm text-gray-500 hover:text-gray-700 font-medium underline" tabIndex={5}>
                                Olvidé mi contraseña
                            </Link>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl focus:outline-none focus:shadow-outline cursor-pointer font-primary"
                    >
                        Iniciar sesión
                    </Button>
                </form>

                <div className="space-y-4">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-300"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <Span className="bg-gray-50 px-2">O continúa con</Span>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button type="button" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
                            <img src="/images/icons/facebook.png" alt="Facebook" className="w-5 h-5" />
                            Facebook
                        </Button>
                        <Button type="button" className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 cursor-pointer">
                            <img src="/images/icons/google.svg" alt="Google" className="w-5 h-5" />
                            Google
                        </Button>
                    </div>
                </div>

                <div className="text-center">
                    <Span className="text-sm">¿No tienes una cuenta? </Span>
                    <Link to={"/register"} className="text-blue-600 hover:text-blue-500">
                        Regístrate
                    </Link>
                </div>
            </div>

        </AuthWrapper>
    );
}