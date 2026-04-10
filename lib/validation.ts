import { z } from "zod";

export const formSchema = z.object({
  dossierType: z.string(),
  dossierAction: z.string(),

  establishment: z.string(),
  uh: z.string().max(3),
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

  socialSecurityNumber: z.string(),

  coverageType: z.string(),
});
