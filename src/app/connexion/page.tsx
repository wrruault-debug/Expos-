import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Connexion · Expos—" };

export default function ConnexionPage() {
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="font-display text-2xl italic text-text">Se connecter</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-accent hover:text-accent-hover">
          Inscris-toi
        </Link>
      </p>
      <LoginForm />
      <p className="mt-6 text-xs text-text-muted">
        Démo : identifiant <span className="text-text-secondary">clara_expo</span> (ou tout
        autre pseudo créé en base), mot de passe <span className="text-text-secondary">password123</span>.
      </p>
    </div>
  );
}
