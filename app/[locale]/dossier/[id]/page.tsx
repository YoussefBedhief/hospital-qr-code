import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { administrativeForm } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getTranslations } from "next-intl/server";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;

  const data = await db
    .select()
    .from(administrativeForm)
    .where(eq(administrativeForm.id, id))
    .limit(1);

  const form = data[0];

  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dossier_detail" });

  if (!form) {
    return (
      <div className="p-6 text-center text-gray-500">{t("not_found")}</div>
    );
  }

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto" dir={dir}>
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">{t("header.title")}</h1>
        <p className="text-sm text-gray-500">ID: {form.id}</p>
      </div>

      {/* DOSSIER ADMIN */}
      <Card>
        <CardHeader>
          <CardTitle>{t("admin.title")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label={t("admin.dossierType")} value={form.dossierType} />
          <Info label={t("admin.dossierAction")} value={form.dossierAction} />
        </CardContent>
      </Card>

      {/* LIEU */}
      <Card>
        <CardHeader>
          <CardTitle>{t("lieu.title")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label={t("lieu.establishment")} value={form.establishment} />
          <Info label={t("lieu.service")} value={form.service} />
          <Info label={t("lieu.doctor")} value={form.doctor} />
          <Info label={t("lieu.careDate")} value={form.careDate} />
        </CardContent>
      </Card>

      {/* IDENTITÉ */}
      <Card>
        <CardHeader>
          <CardTitle>{t("identite.title")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label={t("identite.lastName")} value={form.lastName} />
          <Info label={t("identite.firstName")} value={form.firstName} />
          <Info label={t("identite.birthDate")} value={form.birthDate} />
          <Info label={t("identite.gender")} value={form.gender} />
          <Info label={t("identite.birthCountry")} value={form.birthCountry} />
          <Info label={t("identite.cin")} value={form.cin} />
          <Info label={t("identite.birthCity")} value={form.birthCity} />
          <Info label={t("identite.phone")} value={form.phone} />
          <Info label={t("identite.email")} value={form.email} />
          <Info label={t("identite.address")} value={form.address} />
        </CardContent>
      </Card>

      {/* SÉCURITÉ SOCIALE */}
      <Card>
        <CardHeader>
          <CardTitle>{t("securite.title")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info
            label={t("securite.number")}
            value={form.socialSecurityNumber}
          />
        </CardContent>
      </Card>

      {/* COUVERTURE */}
      <Card>
        <CardHeader>
          <CardTitle>{t("assurance.title")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info
            label={t("assurance.coverageType")}
            value={t(`${form.coverageType}`)}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function Info({ label, value }: any) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-gray-500 text-xs">{label}</span>
      <span className="font-medium text-gray-900">{value ?? "—"}</span>
    </div>
  );
}
