CREATE TYPE "public"."language" AS ENUM('fr', 'en', 'ar');--> statement-breakpoint
ALTER TABLE "administrative_form" ADD COLUMN "language" "language" DEFAULT 'ar';