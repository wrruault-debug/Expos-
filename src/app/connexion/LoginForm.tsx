"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <div>
        <label htmlFor="identifier" className="mb-1 block text-sm font-medium text-text-secondary">
          Email ou pseudo
        </label>
        <input
          id="identifier"
          name="identifier"
          className="w-full rounded-sm border border-border bg-elevated px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        />
        {state?.errors?.identifier && (
          <p className="mt-1 text-xs text-danger">{state.errors.identifier[0]}</p>
        )}
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-text-secondary">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="w-full rounded-sm border border-border bg-elevated px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        />
        {state?.errors?.password && (
          <p className="mt-1 text-xs text-danger">{state.errors.password[0]}</p>
        )}
      </div>
      {state?.message && <p className="text-sm text-danger">{state.message}</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-base hover:bg-accent-hover disabled:opacity-60"
      >
        {pending ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
