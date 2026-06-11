export const LANGUAGES: { [key: string]: { name: string; flag: string } } = {
  uz: { name: "O‘zbekcha", flag: "/assets/flags/uz.avif" },
  ru: { name: "Русский", flag: "/assets/flags/ru.avif" },
} as const;

export const DEFAULT_LANGUAGE = "uz";
