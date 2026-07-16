import * as z from "zod";

export const SignupFormSchema = z.object({
  displayName: z
    .string()
    .min(2, { error: "Le nom doit contenir au moins 2 caractères." })
    .max(50)
    .trim(),
  username: z
    .string()
    .min(3, { error: "Le pseudo doit contenir au moins 3 caractères." })
    .max(20, { error: "Le pseudo ne peut pas dépasser 20 caractères." })
    .regex(/^[a-zA-Z0-9_]+$/, {
      error: "Le pseudo ne peut contenir que des lettres, chiffres et underscores.",
    })
    .trim(),
  email: z.email({ error: "Merci de saisir un email valide." }).trim(),
  password: z
    .string()
    .min(8, { error: "Le mot de passe doit contenir au moins 8 caractères." })
    .trim(),
});

export type SignupFormState =
  | {
      errors?: {
        displayName?: string[];
        username?: string[];
        email?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;

export const LoginFormSchema = z.object({
  identifier: z.string().min(1, { error: "Merci de saisir un email ou un pseudo." }).trim(),
  password: z.string().min(1, { error: "Merci de saisir un mot de passe." }),
});

export type LoginFormState =
  | {
      errors?: {
        identifier?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;
