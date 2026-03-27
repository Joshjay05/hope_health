"use client";

import { useRouter, usePathname } from "next/navigation";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const languages = [
    { code: "en", name: "EN", flag: "🇬🇧" },
    { code: "es", name: "ES", flag: "🇪🇸" },
    { code: "fr", name: "FR", flag: "🇫🇷" },
    { code: "ar", name: "AR", flag: "🇸🇦" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
  ];

  const handleChange = (newLocale: string) => {
    router.push(`/${newLocale}${pathname.replace(/^\/[^\/]+/, "")}`);
  };

  return (
    <div className="relative group">
      <button
        title="globe"
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
      >
        <Globe className="w-4 h-4" />
      </button>

      <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleChange(lang.code)}
            className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
          >
            <span>{lang.flag}</span>
            <span>{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
