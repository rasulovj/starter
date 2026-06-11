import type { ReactElement, ReactNode } from "react";

import { render } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router";
import { vi } from "vitest";

interface ProvidersProps {
  children: ReactNode;
}

// Mock translation function that returns the key
const mockT = (key: string, options?: Record<string, unknown>) => {
  if (!options) return key;

  let result = key;

  Object.entries(options).forEach(([placeholder, value]) => {
    if (placeholder !== "ns") {
      result = result.replace(`{{${placeholder}}}`, String(value));
    }
  });
  return result;
};

// Mock Tolgee hooks and components
vi.mock("@tolgee/react", () => ({
  useTranslate: () => ({
    t: mockT,
  }),
  T: ({ keyName, params }: { keyName: string; params?: Record<string, unknown> }) => {
    const text = mockT(keyName, params);
    return <span>{text}</span>;
  },
  TolgeeProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

function AllProviders({ children }: ProvidersProps) {
  return <BrowserRouter>{children}</BrowserRouter>;
}

// Custom render function that includes all providers
export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return { ...render(ui, { wrapper: AllProviders, ...options }), user: userEvent.setup() };
}

export { axe } from "jest-axe";

export * from "@testing-library/react";
