"use client";

import { useRouter } from "next/navigation";
import ReactCountryFlag from "react-country-flag";

const languages = [
  { lang: "fr", country: "FR", label: "Français" },
  { lang: "en", country: "GB", label: "English" },
  { lang: "ar", country: "TN", label: "العربية" },
];

export default function HomePage() {
  const router = useRouter();

  const handleSelect = (lang: string) => {
    localStorage.setItem("lang", lang);
    router.push(`/${lang}/form`);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="space-y-6 text-center">
        
        <div className="flex gap-4 justify-center">
          {languages.map((lang) => (
            <button
              key={lang.lang}
              onClick={() => handleSelect(lang.lang)}
              className="flex flex-col items-center justify-center 
                         w-24 h-24 rounded-xl border bg-white 
                         shadow-sm hover:shadow-md 
                         hover:scale-105 transition"
            >
              <ReactCountryFlag
                countryCode={lang.country}
                svg
                style={{
                  width: "2em",
                  height: "2em",
                }}
              />
              <span className="text-sm mt-1">{lang.label}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}