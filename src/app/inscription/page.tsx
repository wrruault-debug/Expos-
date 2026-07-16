import Link from "next/link";
import { SignupForm } from "./SignupForm";

export const metadata = { title: "Créer un compte · Expos—" };

export default function InscriptionPage() {
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="font-display text-2xl italic text-text">Créer un compte</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="text-accent hover:text-accent-hover">
          Connecte-toi
        </Link>
      </p>
      <SignupForm />
    </div>
  );
}
