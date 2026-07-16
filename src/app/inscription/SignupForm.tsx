"use client";

import { useActionState } from "react";
import { signup } from "@/app/actions/auth";

export function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <div>
        <label htmlFor="displayName" className="mb-1 block text-sm font-medium text-text-secondary">
          Nom affiché
        </label>
        <input
          id="displayName"
          name="displayName"
          className="w-full rounded-sm border border-border bg-elevated px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        />
        {state?.errors?.displayName && (
          <p className="mt-1 text-xs text-danger">{state.errors.displayName[0]}</p>
        )}
      </div>
      <div>
        <label htmlFor="username" className="mb-1 block text-sm font-medium text-text-secondary">
          Pseudo
        </label>
        <input
          id="username"
          name="username"
          className="w-full rounded-sm border border-border bg-elevated px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        />
        {state?.errors?.username && (
          <p className="mt-1 text-xs text-danger">{state.errors.username[0]}</p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-text-secondary">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="w-full rounded-sm border border-border bg-elevated px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
        />
        {state?.errors?.email && (
          <p className="mt-1 text-xs text-danger">{state.errors.email[0]}</p>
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
        {pending ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
}
