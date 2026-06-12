import { useTranslate } from "@tolgee/react";

import { PageHeader } from "@/components/app/page-header";

export function SettingsPage() {
  const { t } = useTranslate("settings");

  return (
    <section className="space-y-6">
      <PageHeader title={t("page.title")} description={t("page.description")} />
    </section>
  );
}
