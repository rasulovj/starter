import { useEffect, useState } from "react";

import { useTranslate } from "@tolgee/react";

import { DEFAULT_LANGUAGE, LANGUAGES } from "@/constants";

import { tolgee } from "@/libs/tolgee";

export function LanguageSelector() {
  const { t } = useTranslate("settings");
  const [pendingLanguage, setPendingLanguage] = useState<string | null>(null);
  const currentLanguage = tolgee.getLanguage() || DEFAULT_LANGUAGE;
  const selectedLanguage =
    pendingLanguage && pendingLanguage !== currentLanguage ? pendingLanguage : currentLanguage;

  useEffect(() => {
    console.info("[tolgee] active language", {
      appLanguage: currentLanguage,
      browserLanguage: navigator.language,
      browserLanguages: navigator.languages,
    });
  }, [currentLanguage]);

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">{t("language.label")}</span>
      <select
        aria-label={t("language.label")}
        className="border-input bg-background rounded-md border px-3 py-2 text-sm"
        value={selectedLanguage}
        onChange={(event) => {
          const nextLanguage = event.target.value;

          setPendingLanguage(nextLanguage);
          void tolgee.changeLanguage(nextLanguage);
        }}
      >
        {Object.entries(LANGUAGES).map(([code, language]) => (
          <option key={code} value={code}>
            {language.name}
          </option>
        ))}
      </select>
    </label>
  );
}
