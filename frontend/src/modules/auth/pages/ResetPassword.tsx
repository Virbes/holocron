import { type FormEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { resetPassword } from "@/api/auth";
import { InputAuth, InvalidFeedback } from "@/components/app/ui";
import { H1, H2 } from "@/components/app/ui/Typography";
import { Button } from "@/components/ui/button";
import { apiProblem } from "@/utils/fieldErrors";

import AuthWrapper from "../components/AuthWrapper";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!token) {
      setErrors({ token: "el enlace no incluye un token" });
      return;
    }
    setProcessing(true);
    setErrors({});
    resetPassword({
      token,
      password,
      password_confirmation: confirmation,
    })
      .then(() => setDone(true))
      .catch((reason: unknown) => {
        const problem = apiProblem(reason);
        if (Object.keys(problem.fields).length > 0) {
          setErrors(problem.fields);
          return;
        }
        setErrors({ token: problem.message || "el enlace no es válido o ya venció" });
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
          <H2>Nueva contraseña</H2>
        </div>

        {done ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              La contraseña quedó actualizada. Entra con el correo y la contraseña nueva.
            </p>
            <Button asChild className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl">
              <Link to="/login">Ir al inicio de sesión</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <InputAuth
              type="password"
              autoComplete="new-password"
              placeholder="Nueva contraseña"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errors.password}
              required
              minLength={8}
            />
            <InvalidFeedback error={errors.password} customMessage="La contraseña debe tener al menos 8 caracteres" />
            <InputAuth
              type="password"
              autoComplete="new-password"
              placeholder="Confirmar contraseña"
              name="password_confirmation"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              error={errors.password_confirmation}
              required
              minLength={8}
            />
            <InvalidFeedback error={errors.password_confirmation} customMessage="La contraseña no coincide" />
            {errors.token ? <p className="text-sm text-red-700">{errors.token}</p> : null}
            <Button
              type="submit"
              disabled={processing || !token}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl cursor-pointer font-primary"
            >
              {processing ? "Guardando…" : "Guardar contraseña"}
            </Button>
            <div className="text-center">
              <Link to="/forgot-password" className="text-sm text-gray-600 hover:underline">
                Pedir otro enlace
              </Link>
            </div>
          </form>
        )}
      </div>
    </AuthWrapper>
  );
}
