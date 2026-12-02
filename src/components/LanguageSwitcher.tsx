"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select website language"
      className="fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-[#E8E2D9] bg-white/95 p-1 shadow-sm backdrop-blur"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-full px-3 py-2 text-xs font-medium transition sm:px-4 ${
          language === "en"
            ? "bg-[#242424] text-white"
            : "text-[#777] hover:bg-[#FAF9F6]"
        }`}
      >
        🇬🇧 English
      </button>

      <button
        type="button"
        onClick={() => setLanguage("bn")}
        aria-pressed={language === "bn"}
        className={`rounded-full px-3 py-2 text-xs font-medium transition sm:px-4 ${
          language === "bn"
            ? "bg-[#242424] text-white"
            : "text-[#777] hover:bg-[#FAF9F6]"
        }`}
      >
        🇧🇩 বাংলা
      </button>
    </div>
  );
}
