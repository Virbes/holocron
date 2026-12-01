import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";

import { registerAccount, type Gender } from "../api/auth";
import { authMessage, fieldErrors } from "../utils/fieldErrors";

export function RegisterPage() {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const register = useMutation({
    mutationFn: () =>
      registerAccount({
        username,
        firstname,
        lastname,
        email,
        gender,
        password,
        password_confirmation: passwordConfirmation,
        accept_terms: acceptTerms,
      }),
    onSuccess: () => {
      setPassword("");
      setPasswordConfirmation("");
    },
  });

  const fields = register.isError ? fieldErrors(register.error) : {};
  const message = register.isError ? authMessage(register.error) : null;

  if (register.isSuccess) {
    return (
      <>
        <header className="top">
          <div>
            <p className="eyebrow">ms-auth</p>
            <h1>Cuenta creada</h1>
          </div>
        </header>
        <p className="lede">
          {register.data.email} quedó registrado. El correo todavía no se verifica. Entra con esa
          cuenta.
        </p>
        <Link to="/login">Entrar</Link>
      </>
    );
  }

  return (
    <>
      <header className="top">
        <div>
          <p className="eyebrow">ms-auth</p>
          <h1>Crear cuenta</h1>
        </div>
      </header>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          register.mutate();
        }}
      >
        {message ? <p className="error">{message}</p> : null}
        <label>
          Usuario
          <input name="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
          {fields.username ? <span className="error">{fields.username}</span> : null}
        </label>
        <div className="split">
          <label>
            Nombre
            <input name="firstname" value={firstname} onChange={(event) => setFirstname(event.target.value)} required />
            {fields.firstname ? <span className="error">{fields.firstname}</span> : null}
          </label>
          <label>
            Apellidos
            <input name="lastname" value={lastname} onChange={(event) => setLastname(event.target.value)} required />
            {fields.lastname ? <span className="error">{fields.lastname}</span> : null}
          </label>
        </div>
        <label>
          Correo
          <input type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          {fields.email ? <span className="error">{fields.email}</span> : null}
        </label>
        <fieldset className="choice">
          <legend>Género</legend>
          <label className="check">
            <input type="radio" name="gender" checked={gender === "male"} onChange={() => setGender("male")} />
            Masculino
          </label>
          <label className="check">
            <input type="radio" name="gender" checked={gender === "female"} onChange={() => setGender("female")} />
            Femenino
          </label>
        </fieldset>
        <label>
          Contraseña
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={8}
          />
        </label>
        <label>
          Confirmar contraseña
          <input
            type="password"
            name="password_confirmation"
            autoComplete="new-password"
            value={passwordConfirmation}
            onChange={(event) => setPasswordConfirmation(event.target.value)}
            required
            minLength={8}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(event) => setAcceptTerms(event.target.checked)}
            required
          />
          Acepto los términos
        </label>
        <button type="submit" disabled={register.isPending}>
          {register.isPending ? "Creando…" : "Crear cuenta"}
        </button>
        <p className="detail">
          ¿Ya tienes cuenta? <Link to="/login">Entrar</Link>
        </p>
      </form>
    </>
  );
}
