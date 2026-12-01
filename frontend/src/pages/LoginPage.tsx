import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginAccount } from "../api/auth";
import { setToken } from "../auth/session";
import { authMessage, fieldErrors } from "../utils/fieldErrors";

export function LoginPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const login = useMutation({
    mutationFn: () => loginAccount(email, password),
    onSuccess: (token) => {
      setToken(token.access_token);
      queryClient.setQueryData(["session"], token.user);
      setPassword("");
      void navigate("/");
    },
  });

  const fields = login.isError ? fieldErrors(login.error) : {};
  const message = login.isError ? authMessage(login.error) : null;

  return (
    <>
      <header className="top">
        <div>
          <p className="eyebrow">ms-auth</p>
          <h1>Entrar</h1>
        </div>
      </header>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          login.mutate();
        }}
      >
        {message ? <p className="error">{message}</p> : null}
        <label>
          Correo
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          {fields.email ? <span className="error">{fields.email}</span> : null}
        </label>
        <label>
          Contraseña
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {fields.password ? <span className="error">{fields.password}</span> : null}
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(event) => setShowPassword(event.target.checked)}
          />
          Mostrar contraseña
        </label>
        <button type="submit" disabled={login.isPending}>
          {login.isPending ? "Entrando…" : "Entrar"}
        </button>
        <p className="detail">
          ¿No tienes cuenta? <Link to="/registro">Crear una</Link>
        </p>
      </form>
    </>
  );
}
