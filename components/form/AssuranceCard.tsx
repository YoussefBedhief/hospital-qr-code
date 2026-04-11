import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useTranslations } from "next-intl";
import { Controller } from "react-hook-form";
import Required from "./Required";

export default function AssuranceCard({ form }: any) {
  const t = useTranslations("assurance");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
      </CardHeader>

      <CardContent>
        <Controller
          name="coverageType"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                {t("coverageType.label")} <Required />
              </FieldLabel>

              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                className="space-y-3"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="cnam_and_complementary" />
                  {t("coverageType.cnam_and_complementary")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="cnam_only" />
                  {t("coverageType.cnam_only")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="no_coverage" />
                  {t("coverageType.no_coverage")}
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="other" />
                  {t("coverageType.other")}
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
