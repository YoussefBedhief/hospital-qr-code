"use client";
import { useRouter } from "next/navigation";

const languages = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇪🇳" },
  { code: "ar", label: "العربية", flag: "🇦🇷" },
];

export default function HomePage() {
  const router = useRouter();

  const handleSelect = (lang: string) => {
    localStorage.setItem("lang", lang); // mémorisation
    router.push(`/${lang}/form`);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="space-y-6 text-center">
        

        <div className="flex gap-4 justify-center">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="flex flex-col items-center justify-center 
                         w-24 h-24 rounded-xl border bg-white 
                         shadow-sm hover:shadow-md 
                         hover:scale-105 transition"
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className="text-sm mt-1">{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}