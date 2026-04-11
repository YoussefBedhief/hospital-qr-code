import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function AssuranceCard({ form }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CNAM / Assurance complémentaire santé</CardTitle>
      </CardHeader>

      <CardContent>
        <Controller
          name="coverageType"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                Type de couverture
                <Required />
              </FieldLabel>

              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                className="space-y-3"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="cnam_and_complementary" />
                  CNAM + Assurance complémentaire
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="cnam_only" />
                  CNAM uniquement
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="no_coverage" />
                  Pas de couverture (reste à charge)
                </div>

                <div className="flex items-center gap-2">
                  <RadioGroupItem value="other" />
                  Autre couverture (militaire, etc.)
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
