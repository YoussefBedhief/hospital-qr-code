import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useTranslations } from "next-intl";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function DossierCard({ form }: any) {
  const t = useTranslations("dossier");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col sm:flex-row justify-center items-center space-y-6">
        {/* DOSSIER TYPE */}
        <Controller
          name="dossierType"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                {t("type.label")} <Required />
              </FieldLabel>

              <RadioGroup onValueChange={field.onChange} value={field.value}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="self" />
                  {t("type.self")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="minor_or_protected" />
                  {t("type.minor_or_protected")}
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
                {t("action.label")} <Required />
              </FieldLabel>

              <RadioGroup onValueChange={field.onChange} value={field.value}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="consultation" />
                  {t("action.consultation")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="hospitalisation" />
                  {t("action.hospitalisation")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="urgences" />
                  {t("action.urgences")}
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
