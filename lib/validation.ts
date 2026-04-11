import { z } from "zod";

export const formSchema = z.object({
  language: z.enum(["fr", "en", "ar"]).default("ar").optional(),
  dossierType: z.string(),
  dossierAction: z.string(),

  establishment: z.string(),
  service: z.string(),
  doctor: z.string(),
  careDate: z.string(),

  firstName: z.string(),
  lastName: z.string(),
  birthDate: z.string(),
  gender: z.string(),
  birthCountry: z.string(),
  birthCity: z.string(),
  phone: z.string(),
  email: z.string().email(),
  address: z.string(),
  cin: z.string().max(8),

  socialSecurityNumber: z.string(),

  coverageType: z.string(),
});
