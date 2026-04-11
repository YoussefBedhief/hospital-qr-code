"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { formSchema } from "@/lib/validation";
import { Button } from "../ui/button";

import AssuranceCard from "./AssuranceCard";
import DossierCard from "./DossierCard";
import IdentiteCard from "./IdentiteCard";
import LieuCard from "./LieuCard";
import SecuriteCard from "./SecuriteCard";

import { QRCodeCanvas } from "qrcode.react";

type FormValues = z.infer<typeof formSchema>;

export default function FormContainer() {
  const t = useTranslations("form");
  const locale = useLocale() as "ar" | "fr" | "en";

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      establishment: "CHU LA RABTA",
      language: locale ? locale : "ar",
    },
  });

  const [createdId, setCreatedId] = React.useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    const res = await fetch("/api/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setCreatedId(result.id);
  };

  const qrValue = createdId
    ? `${window.location.origin}/${locale}/dossier/${createdId}`
    : "";

  return (
    <div className="space-y-6">
      {!createdId && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <DossierCard form={form} />
          <LieuCard form={form} />
          <IdentiteCard form={form} />
          <SecuriteCard form={form} />
          <AssuranceCard form={form} />

          <Button type="submit" className="bg-black text-white px-4 py-2">
            {t("submit")}
          </Button>
        </form>
      )}

      {createdId && (
        <div className="flex flex-col items-center gap-4 pt-8">
          <p className="text-sm text-gray-500">{t("qr.instruction")}</p>
          <QRCodeCanvas value={qrValue} size={180} />
          <p className="text-xs text-gray-400">{qrValue}</p>
        </div>
      )}
    </div>
  );
}
