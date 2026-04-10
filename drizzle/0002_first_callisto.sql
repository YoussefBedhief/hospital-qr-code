ALTER TABLE "administrative_form" ADD COLUMN "created_at" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "administrative_form" ADD COLUMN "updated_at" timestamp DEFAULT now();