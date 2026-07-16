import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// En l'absence de .env (ex. build sans configuration), on retombe sur une
// clé de développement fixe plutôt que de faire planter le build : ce projet
// est une démo locale, pas un service en production avec de vrais secrets.
const DEV_FALLBACK_SECRET = "expos-dev-fallback-secret-do-not-use-in-production";

const secretKey = process.env.SESSION_SECRET;
if (!secretKey && process.env.NODE_ENV === "production") {
  console.warn(
    "[expos] SESSION_SECRET n'est pas défini : copie .env.example en .env et redémarre. Utilisation d'une clé de secours pour ne pas bloquer le build."
  );
}
const encodedKey = new TextEncoder().encode(secretKey ?? DEV_FALLBACK_SECRET);

export type SessionPayload = {
  userId: string;
};

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(encodedKey);
}

export async function decrypt(session: string | undefined = "") {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as SessionPayload & { exp: number; iat: number };
  } catch {
    return null;
  }
}

export const SESSION_COOKIE = "expos_session";

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const session = await encrypt({ userId });
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(SESSION_COOKIE)?.value;
  if (!cookie) return null;
  const session = await decrypt(cookie);
  return session?.userId ?? null;
}
