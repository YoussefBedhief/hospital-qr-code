import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function LieuCard({ form }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lieu et date</CardTitle>
      </CardHeader>

      <CardContent className="gap-4 sm:grid sm:grid-cols-1">
        {/* ÉTABLISSEMENT */}
        <Controller
          name="establishment"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="col-span-2" data-invalid={fieldState.invalid}>
              <FieldLabel>
                Établissement:
                <Required />
              </FieldLabel>
              <Input
                {...field}
                defaultValue={"CHU LA RABTA"}
                required
                value={"CHU LA RABTA"}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* SERVICE */}
        <Controller
          name="service"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Service</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* MÉDECIN */}
        <Controller
          name="doctor"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Médecin</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* DATE DES SOINS */}
        <Controller
          name="careDate"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="col-span-2" data-invalid={fieldState.invalid}>
              <FieldLabel>
                Date des soins
                <Required />
              </FieldLabel>
              <Input type="date" {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </CardContent>
    </Card>
  );
}
