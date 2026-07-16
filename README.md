# Expos—

Le Letterboxd des musées et expositions de Paris : note, commente et découvre les lieux
culturels parisiens.

## Stack

- Next.js 16 (App Router, Server Actions)
- TypeScript, Tailwind CSS v4
- Prisma 7 + SQLite (adapter `@prisma/adapter-better-sqlite3`)
- Auth maison : session JWT (jose) en cookie httpOnly, mots de passe hashés avec bcrypt

## Démarrer en local

```bash
cp .env.example .env  # variables d'environnement (URL de la base + clé de session)
npm install            # installe les dépendances + génère le client Prisma
npx prisma migrate dev
npm run db:seed        # peuple la base avec des musées, expos et utilisateurs de démo
npm run dev
```

L'app est servie sur http://localhost:3000.

### Compte de démonstration

Après le seed, tout utilisateur créé (ex. `clara_expo`, `hugo.arts`, `mina_museums`...) a pour
mot de passe `password123`.

## Scripts

- `npm run dev` — serveur de développement
- `npm run build` / `npm run start` — build et démarrage en production
- `npm run lint` — ESLint
- `npm run db:seed` — réinitialise et repeuple la base
- `npm run db:migrate` — applique les migrations Prisma (production)

## Structure

- `prisma/schema.prisma` — modèles (User, Item, Review, Follow, WatchlistEntry)
- `prisma/seed.ts` — jeu de données (musées et expositions réels de Paris)
- `src/app` — pages App Router (accueil, `/musees`, `/expositions`, `/i/[slug]`,
  `/u/[username]`, recherche, auth)
- `src/components` — composants d'UI partagés
- `src/lib` — accès base de données, session, utilitaires
