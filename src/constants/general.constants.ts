export const LANGUAGES: Record<string, { name: string }> = {
  en: { name: "English" },
  uz: { name: "O‘zbekcha" },
  ru: { name: "Русский" },
} as const;

export const DEFAULT_LANGUAGE = "en";
