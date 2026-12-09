// @ts-nocheck
import { type FormEventHandler, useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import { useViewer } from "@/viewer";
import { useFields } from "@/hooks/useFields";
import { registerAccount } from "@/api/auth";
import { rememberPendingEmail } from "@/auth/session";
import { apiProblem } from "@/utils/fieldErrors";

import { Button } from '@/components/ui/button';
import { InputAuth, InvalidFeedback } from '@/components/app/ui';

import { H1, H2, Span } from '@/components/app/ui/Typography';

export default function Register() {

    const navigate = useNavigate();
    const { name } = useViewer();
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState<string | null>(null);

    const { data, setData, reset } = useFields({
        username: '',
        firstname: '',
        lastname: '',
        email: '',
        gender: '',
        password: '',
        password_confirmation: '',
        accept_terms: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        setFormError(null);
        if (data.gender !== 'male' && data.gender !== 'female') {
            setErrors({ gender: 'requerido' });
            return;
        }
        setProcessing(true);
        setErrors({});
        registerAccount({
            username: data.username.trim(),
            firstname: data.firstname.trim(),
            lastname: data.lastname.trim(),
            email: data.email.trim(),
            gender: data.gender,
            password: data.password,
            password_confirmation: data.password_confirmation,
            accept_terms: data.accept_terms,
        })
            .then(() => {
                const email = data.email.trim();
                rememberPendingEmail(email);
                reset('password', 'password_confirmation');
                navigate('/verification-notice', { state: { email } });
            })
            .catch((error: unknown) => {
                const problem = apiProblem(error);
                if (Object.keys(problem.fields).length > 0) {
                    setErrors(problem.fields);
                    return;
                }
                setFormError(problem.message || 'No se pudo crear la cuenta.');
            })
            .finally(() => setProcessing(false));
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="card-register w-full max-w-md p-8 rounded-lg shadow-2xl mt-4 mb-4">
                <div className="text-center mb-8">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <img src="/images/favicon/favicon3.png" alt="Logo" className="w-10 h-10" />
                        <H1>
                            <Link to="/" className="text-2xl font-bold mb-2 text-black">{name}</Link>
                        </H1>
                    </div>
                    <H2 className="text-xl text-gray-600">Crear una cuenta</H2>
                </div>

                <form className="space-y-4" onSubmit={submit}>
                    {formError && (
                        <p className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg p-3">{formError}</p>
                    )}
                    <div>
                        <InputAuth placeholder="Alias o Nombre de usuario" name="username" value={data.username} onChange={(e) => setData('username', e.target.value)} error={errors.username} />
                        <InvalidFeedback error={errors.username} customMessage="El nombre de usuario ya está en uso" />
                    </div>

                    <div className="flex space-x-4">
                        <div>
                            <InputAuth placeholder="Nombres" name="firstname" value={data.firstname} onChange={(e) => setData('firstname', e.target.value)} error={errors.firstname} />
                            <InvalidFeedback error={errors.firstname} customMessage="El nombre es requerido" />
                        </div>
                        <div>
                            <InputAuth placeholder="Apellidos" name="lastname" value={data.lastname} onChange={(e) => setData('lastname', e.target.value)} error={errors.lastname} />
                            <InvalidFeedback error={errors.lastname} customMessage="El apellido es requerido" />
                        </div>
                    </div>

                    <div>
                        <InputAuth type="email" placeholder="Correo electrónico" name="email" value={data.email} onChange={(e) => setData('email', e.target.value)} error={errors.email} />
                        <InvalidFeedback error={errors.email} customMessage="El correo electrónico ya está en uso" />
                    </div>

                    {/* Gender Selection */}
                    <div className="space-y-2">
                        <div className="flex space-x-6 justify-center items-center">
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="male"
                                    name="gender"
                                    value="male"
                                    checked={data.gender === 'male'}
                                    onChange={(e) => setData('gender', e.target.value)}
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                />
                                <label htmlFor="male" className="ml-2 text-sm font-medium text-gray-900 cursor-pointer">
                                    Masculino
                                </label>
                            </div>
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="female"
                                    name="gender"
                                    value="female"
                                    checked={data.gender === 'female'}
                                    onChange={(e) => setData('gender', e.target.value)}
                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                />
                                <label htmlFor="female" className="ml-2 text-sm font-medium text-gray-900 cursor-pointer">
                                    Femenino
                                </label>
                            </div>
                        </div>
                        {errors.gender && (
                            <InvalidFeedback error={errors.gender} customMessage="Debes seleccionar un género" />
                        )}
                    </div>

                    <div>
                        <InputAuth type="password" placeholder="Contraseña" name="password" value={data.password} onChange={(e) => setData('password', e.target.value)} error={errors.password} />
                        <InvalidFeedback error={errors.password} customMessage="La contraseña es requerida" />
                    </div>

                    <div>
                        <InputAuth type="password" placeholder="Confirmar Contraseña" name="password_confirmation" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} error={errors.password_confirmation} />
                        <InvalidFeedback error={errors.password_confirmation} customMessage="La contraseña no coincide" />
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-gray-300"></span>
                            </div>
                            <div className="relative flex justify-center  text-sm">
                                <Span className="px-2 text-gray-500 bg-white">
                                    Registrarse con
                                </Span>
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

                    <div className="mb-4 pb-5">
                        <div className="flex items-start">
                            <input
                                required
                                type="checkbox"
                                name="terms"
                                className="w-4 h-4 mt-1 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                checked={data.accept_terms}
                                onChange={(e) => setData('accept_terms', e.target.checked)}
                            />
                            <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <a href={"/terms-and-conditions"} target='_blank' className="text-blue-500 text-[13px]">
                                    He leído y acepto los Términos y Condiciones y la Política de Privacidad del sistema.
                                </a>
                            </label>
                        </div>

                        <InvalidFeedback error={errors.accept_terms} customMessage="Debes aceptar los términos y condiciones" />
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl focus:outline-none focus:shadow-outline cursor-pointer font-primary"
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Registrarte
                    </Button>
                    <div className="text-center mt-4">
                        <Link to="/login" className="text-gray-600 hover:underline">¿Ya tienes una cuenta?</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}