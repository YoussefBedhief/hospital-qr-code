import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function DossierCard({ form }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dossier administratif</CardTitle>
      </CardHeader>

      <CardContent className=" flex flex-col sm:flex-row justify-center items-center space-y-6">
        {/* DOSSIER TYPE */}
        <Controller
          name="dossierType"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                Je prépare :<Required />
              </FieldLabel>

              <RadioGroup onValueChange={field.onChange} value={field.value}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="self" />
                  Mon dossier
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="minor_or_protected" />
                  Patient mineur / protégé
                </div>
              </RadioGroup>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* ACTION */}
        <Controller
          name="dossierAction"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                Type :<Required />
              </FieldLabel>

              <RadioGroup onValueChange={field.onChange} value={field.value}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="consultation" />
                  Consultation
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="hospitalisation" />
                  Hospitalisation
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="urgences" />
                  Urgences
                </div>
              </RadioGroup>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </CardContent>
    </Card>
  );
}
