import { FormatIcu } from "@tolgee/format-icu";
import { BackendFetch, DevTools, LanguageDetector, LanguageStorage, Tolgee } from "@tolgee/react";

import { DEFAULT_LANGUAGE, LANGUAGES } from "@/constants";

// NOTE: FOR DEVELOPMENT MODE ONLY
const devOptions = import.meta.env.DEV
  ? {
      apiUrl: import.meta.env.APP_TOLGEE_API_URL,
      apiKey: import.meta.env.APP_TOLGEE_API_KEY,
    }
  : {};

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatIcu())
  .use(BackendFetch({ prefix: "/i18n", fallbackOnFail: true, timeout: 5000 }))
  .use(LanguageStorage())
  .use(LanguageDetector())
  .init({
    availableLanguages: Object.keys(LANGUAGES),
    defaultLanguage: DEFAULT_LANGUAGE,
    defaultNs: "common",
    availableNs: ["common", "home", "about"],

    ...devOptions,
  });
