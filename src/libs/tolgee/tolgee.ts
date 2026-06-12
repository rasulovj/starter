import { FormatIcu } from "@tolgee/format-icu";
import { DevTools, LanguageDetector, LanguageStorage, Tolgee } from "@tolgee/react";

import { DEFAULT_LANGUAGE, LANGUAGES } from "@/constants";

const apiUrl = import.meta.env.APP_TOLGEE_API_URL;
const apiKey = import.meta.env.APP_TOLGEE_API_KEY;

const tolgeeOptions =
  apiUrl && apiKey
    ? {
        apiUrl,
        apiKey,
      }
    : {};

export const tolgee = Tolgee()
  .use(DevTools())
  .use(FormatIcu())
  .use(LanguageStorage())
  .use(LanguageDetector())
  .init({
    availableLanguages: Object.keys(LANGUAGES),
    defaultLanguage: DEFAULT_LANGUAGE,
    defaultNs: "common",
    availableNs: ["common", "dashboard", "books", "authors", "users", "settings"],

    ...tolgeeOptions,
  });
