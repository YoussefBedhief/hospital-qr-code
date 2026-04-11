import {
  date,
  pgEnum,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const languageEnum = pgEnum("language", ["fr", "en", "ar"]);

export const administrativeForm = pgTable("administrative_form", {
  id: varchar("id").primaryKey(),

  language: languageEnum("language").default("ar"),

  dossierType: varchar("dossier_type"),
  dossierAction: varchar("dossier_action"),

  establishment: text("establishment"),
  service: text("service"),
  doctor: text("doctor"),
  careDate: date("care_date"),

  firstName: text("first_name"),
  lastName: text("last_name"),
  birthDate: date("birth_date"),
  gender: varchar("gender"),
  birthCountry: text("birth_country"),
  birthCity: text("birth_city"),
  cin: text("cin"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),

  socialSecurityNumber: text("social_security_number"),

  coverageType: text("coverage_type"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
