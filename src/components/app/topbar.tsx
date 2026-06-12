import { useTranslate } from "@tolgee/react";

import { LanguageSelector } from "@/components/app/language-selector";

export function AppTopbar() {
  const { t } = useTranslate("common");

  return (
    <header className="border-border bg-background/95 sticky top-0 z-10 border-b px-6 py-4 backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
            {t("app.topbar")}
          </p>
        </div>
        <LanguageSelector />
      </div>
    </header>
  );
}
