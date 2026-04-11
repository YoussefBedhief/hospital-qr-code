import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function SecuriteCard({ form }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Couverture sécurité sociale</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* NUMÉRO SÉCURITÉ SOCIALE */}
        <Controller
          name="socialSecurityNumber"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                Numéro de sécurité sociale
                <Required />
              </FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* JUSTIFICATIF (FILE) */}
        <Controller
          name="socialSecurityFile"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Justificatif</FieldLabel>

              <Input
                type="file"
                onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </CardContent>
    </Card>
  );
}
