import { TolgeeProvider } from "@tolgee/react";

import { tolgee } from "@/libs/tolgee";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return <TolgeeProvider tolgee={tolgee}>{children}</TolgeeProvider>;
}
