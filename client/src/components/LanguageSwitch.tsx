import { useLanguage } from "@/hooks/use-language";

export function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 rounded-full border border-border text-sm font-medium hover:bg-muted transition-all active:scale-95 text-foreground"
    >
      {language === "en" ? "FR" : "EN"}
    </button>
  );
}
