import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";

import { forgotPassword } from "@/api/auth";
import { InputAuth } from "@/components/app/ui";
import { H1, H2, Span } from "@/components/app/ui/Typography";
import { Button } from "@/components/ui/button";
import { apiProblem } from "@/utils/fieldErrors";

import AuthWrapper from "../components/AuthWrapper";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setProcessing(true);
    setError(null);
    forgotPassword(email.trim())
      .then(() => setSent(true))
      .catch((reason: unknown) => {
        const problem = apiProblem(reason);
        setError(problem.fields.email || problem.message || "No se pudo enviar el correo.");
      })
      .finally(() => setProcessing(false));
  };

  return (
    <AuthWrapper>
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2">
          <H1>
            <Link to="/" className="text-2xl font-bold text-black">
              Holocron
            </Link>
          </H1>
          <H2>Recuperar contraseña</H2>
        </div>

        {sent ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Si existe una cuenta con ese correo, enviamos un enlace para elegir una contraseña nueva.
              Revisa tu bandeja de entrada.
            </p>
            <Button asChild className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl">
              <Link to="/login">Volver al inicio de sesión</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-gray-600">
              Escribe el correo de tu cuenta. Te enviamos un enlace para restablecer la contraseña.
            </p>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <InputAuth
              type="email"
              autoComplete="email"
              placeholder="Correo electrónico"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={error ?? undefined}
              required
            />
            <Button
              type="submit"
              disabled={processing}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl cursor-pointer font-primary"
            >
              {processing ? "Enviando…" : "Enviar enlace"}
            </Button>
            <div className="text-center">
              <Span className="text-sm">¿Recordaste tu contraseña? </Span>
              <Link to="/login" className="text-blue-600 hover:text-blue-500">
                Iniciar sesión
              </Link>
            </div>
          </form>
        )}
      </div>
    </AuthWrapper>
  );
}
