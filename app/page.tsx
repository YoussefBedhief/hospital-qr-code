"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-xl font-semibold">Choisissez votre langue</h1>
        <select
          onChange={(e) =>
            e.target.value && router.push(`/${e.target.value}/form`)
          }
          defaultValue=""
          className="border p-2 rounded"
        >
          <option value="" disabled>
            -- Choisir --
          </option>
          <option value="fr">Français</option>
          <option value="en">English</option>
          <option value="ar">العربية</option>
        </select>
      </div>
    </div>
  );
}
