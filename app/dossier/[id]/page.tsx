import { db } from "@/db";
import { administrativeForm } from "@/db/schema";
import { eq } from "drizzle-orm";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function Page({ params }: any) {
  const { id } = await params;

  const data = await db
    .select()
    .from(administrativeForm)
    .where(eq(administrativeForm.id, id))
    .limit(1);

  const form = data[0];

  if (!form) {
    return (
      <div className="p-6 text-center text-gray-500">
        Formulaire introuvable
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Dossier patient</h1>
        <p className="text-sm text-gray-500">ID: {form.id}</p>
      </div>

      {/* DOSSIER ADMIN */}
      <Card>
        <CardHeader>
          <CardTitle>Informations administratives</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Type de dossier" value={form.dossierType} />
          <Info label="Action" value={form.dossierAction} />
        </CardContent>
      </Card>

      {/* LIEU */}
      <Card>
        <CardHeader>
          <CardTitle>Lieu et soins</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Établissement" value={form.establishment} />
          <Info label="Service" value={form.service} />
          <Info label="Médecin" value={form.doctor} />
          <Info label="Date des soins" value={form.careDate} />
        </CardContent>
      </Card>

      {/* IDENTITÉ */}
      <Card>
        <CardHeader>
          <CardTitle>Identité du patient</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Nom" value={form.lastName} />
          <Info label="Prénom" value={form.firstName} />
          <Info label="Date de naissance" value={form.birthDate} />
          <Info label="Sexe" value={form.gender} />
          <Info label="Pays" value={form.birthCountry} />
          <Info label="CIN" value={form.cin} />
          <Info label="Ville" value={form.birthCity} />
          <Info label="Téléphone" value={form.phone} />
          <Info label="Email" value={form.email} />
          <Info label="Adresse" value={form.address} />
        </CardContent>
      </Card>

      {/* SÉCURITÉ SOCIALE */}
      <Card>
        <CardHeader>
          <CardTitle>Sécurité sociale</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Numéro" value={form.socialSecurityNumber} />
          {/* <Info
            label="Justificatif"
            value={form.socialSecurityFile ? "Fichier envoyé" : "Aucun fichier"}
          /> */}
        </CardContent>
      </Card>

      {/* COUVERTURE */}
      <Card>
        <CardHeader>
          <CardTitle>Couverture santé</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <Info label="Type de couverture" value={form.coverageType} />
        </CardContent>
      </Card>
    </div>
  );
}

/* 🔥 Composant helper */
function Info({ label, value }: any) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-gray-500 text-xs">{label}</span>
      <span className="font-medium text-gray-900">{value ?? "—"}</span>
    </div>
  );
}
