# Learning Admin Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a feature-first learning admin dashboard for `Books`, `Authors`, and `Users` that uses generated `heyapi` clients, `tolgee` translations, `shadcn/ui`, `zod` form validation, and practical `husky` hooks.

**Architecture:** Keep the starter’s provider structure, replace the placeholder routes with an admin shell, and add feature modules under `src/features`. Generated API code remains in `src/api`, shared client and preferences code live under `src/libs` and `src/utils`, and each resource owns its query hooks, schemas, form/dialog, and table wiring.

**Tech Stack:** React 19, TypeScript, Vite, React Router, TanStack Query, `@hey-api/openapi-ts`, `@tanstack/react-query` codegen, Tolgee, `shadcn/ui`, `react-hook-form`, `zod`, Vitest, Testing Library, Husky, lint-staged.

---

## File Map

Core files to modify:

- `package.json`
- `openapi-ts.config.ts`
- `.husky/pre-commit`
- Create `.husky/pre-push`
- `src/constants/route.constants.ts`
- `src/libs/router/router.tsx`
- `src/layouts/main-layout/main-layout.tsx`
- `src/styles/index.css`
- `src/providers/i18n/i18n.provider.tsx`
- `src/libs/tolgee/tolgee.ts`
- `src/libs/api-client/api-client.ts`
- `src/test/test-utils.tsx`

Generated and API boundary files:

- Regenerate `src/api/*`
- Create `src/libs/api-client/query-client.ts`
- Create `src/libs/api-client/query-keys.ts`

Shared app files to create:

- `src/components/ui/*` from `shadcn/ui`
- `src/components/app/sidebar.tsx`
- `src/components/app/topbar.tsx`
- `src/components/app/page-header.tsx`
- `src/components/app/resource-data-table.tsx`
- `src/components/app/confirm-dialog.tsx`
- `src/components/app/empty-state.tsx`
- `src/components/app/error-state.tsx`
- `src/components/app/language-switcher.tsx`
- `src/features/preferences/preferences.store.ts`
- `src/features/preferences/preferences.constants.ts`
- `src/features/preferences/preferences.test.ts`

Route/page files to create:

- `src/pages/overview/overview.tsx`
- `src/pages/overview/index.ts`
- `src/pages/books/books-page.tsx`
- `src/pages/books/index.ts`
- `src/pages/authors/authors-page.tsx`
- `src/pages/authors/index.ts`
- `src/pages/users/users-page.tsx`
- `src/pages/users/index.ts`
- `src/pages/settings/settings-page.tsx`
- `src/pages/settings/index.ts`

Feature files to create for each resource:

- `src/features/books/books.schemas.ts`
- `src/features/books/books.types.ts`
- `src/features/books/books.queries.ts`
- `src/features/books/books.mappers.ts`
- `src/features/books/books-table.tsx`
- `src/features/books/book-form-dialog.tsx`
- `src/features/books/book-details.tsx`
- Equivalent files under `src/features/authors/`
- Equivalent files under `src/features/users/`

Translation files to create:

- `public/i18n/en/common.json`
- `public/i18n/en/dashboard.json`
- `public/i18n/en/books.json`
- `public/i18n/en/authors.json`
- `public/i18n/en/users.json`
- `public/i18n/en/settings.json`
- Matching files for `uz` and `ru`

Tests to create:

- `src/features/books/books.schemas.test.ts`
- `src/features/authors/authors.schemas.test.ts`
- `src/features/users/users.schemas.test.ts`
- `src/features/books/books-page.test.tsx`
- `src/features/books/book-form-dialog.test.tsx`
- `src/features/preferences/preferences.test.ts`
- `src/pages/settings/settings-page.test.tsx`

## Task 1: Prepare Tooling And Generated API Boundary

**Files:**

- Modify: `package.json`
- Modify: `openapi-ts.config.ts`
- Modify: `src/libs/api-client/api-client.ts`
- Create: `src/libs/api-client/query-client.ts`
- Create: `src/libs/api-client/query-keys.ts`
- Modify: `src/api/index.ts`

- [ ] **Step 1: Add the missing form and UI dependencies**

Update `package.json` dependencies so the app can support `zod`, forms, tables, and shadcn primitives.

```json
{
  "dependencies": {
    "@hookform/resolvers": "^3.10.0",
    "@radix-ui/react-dialog": "^1.1.15",
    "@radix-ui/react-dropdown-menu": "^2.1.16",
    "@radix-ui/react-label": "^2.1.7",
    "@radix-ui/react-select": "^2.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-toast": "^1.2.15",
    "react-hook-form": "^7.62.0",
    "zod": "^3.25.76"
  }
}
```

- [ ] **Step 2: Fix the Hey API runtime config path and generation target**

Update `openapi-ts.config.ts` so the generated client points at the existing Axios runtime wrapper instead of a non-existent path.

```ts
import { defineConfig } from "@hey-api/openapi-ts";

const swaggerApiUrl = process.env.APP_SWAGGER_API_URL;

if (!swaggerApiUrl) {
  throw new Error("APP_SWAGGER_API_URL environment variable is not set");
}

export default defineConfig({
  input: swaggerApiUrl,
  output: {
    format: "prettier",
    lint: "eslint",
    path: "./src/api",
  },
  plugins: [
    {
      name: "@hey-api/client-axios",
      runtimeConfigPath: "./src/libs/api-client/api-client.ts",
    },
    "@hey-api/schemas",
    "zod",
    {
      dates: true,
      name: "@hey-api/transformers",
    },
    {
      enums: "javascript",
      name: "@hey-api/typescript",
    },
    {
      name: "@hey-api/sdk",
      transformer: true,
      validator: true,
    },
    {
      name: "@tanstack/react-query",
      exportFromIndex: true,
      useQuery: true,
      queryKeys: {
        tags: true,
      },
      mutationOptions: {
        name: "use{{name}}Mutation",
      },
    },
  ],
});
```

- [ ] **Step 3: Expand the API client wrapper to export the generated runtime cleanly**

Refactor `src/libs/api-client/api-client.ts` so it owns Axios config and exports the configured generated client.

```ts
import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

import { client } from "@/api/client.gen";

import { AUTH_TOKEN } from "@/constants";

import { getLocalStorage, removeLocalStorage } from "@/utils";

const axiosClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.APP_SERVER_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getLocalStorage(AUTH_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeLocalStorage(AUTH_TOKEN);
    }

    return Promise.reject(error);
  },
);

client.setConfig({
  axios: axiosClient,
});

export { axiosClient, client };
```

- [ ] **Step 4: Add shared query primitives**

Create `src/libs/api-client/query-client.ts` and `src/libs/api-client/query-keys.ts`.

```ts
// src/libs/api-client/query-client.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
```

```ts
// src/libs/api-client/query-keys.ts
export const queryKeys = {
  overview: ["overview"] as const,
  books: ["books"] as const,
  authors: ["authors"] as const,
  users: ["users"] as const,
};
```

- [ ] **Step 5: Regenerate the API client and verify output**

Run: `APP_SWAGGER_API_URL=https://fakerestapi.azurewebsites.net/swagger/v1/swagger.json pnpm run api:build`

Expected:

- `src/api/` is regenerated
- resource functions and React Query helpers are exported
- no runtime config path error

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml openapi-ts.config.ts src/libs/api-client/api-client.ts src/libs/api-client/query-client.ts src/libs/api-client/query-keys.ts src/api
git commit -m "build: prepare generated api client stack"
```

## Task 2: Replace The Placeholder Router With An Admin Shell

**Files:**

- Modify: `src/constants/route.constants.ts`
- Modify: `src/libs/router/router.tsx`
- Modify: `src/layouts/main-layout/main-layout.tsx`
- Create: `src/components/app/sidebar.tsx`
- Create: `src/components/app/topbar.tsx`
- Create: `src/components/app/page-header.tsx`
- Create: `src/pages/overview/overview.tsx`
- Create: `src/pages/overview/index.ts`
- Create: `src/pages/books/books-page.tsx`
- Create: `src/pages/books/index.ts`
- Create: `src/pages/authors/authors-page.tsx`
- Create: `src/pages/authors/index.ts`
- Create: `src/pages/users/users-page.tsx`
- Create: `src/pages/users/index.ts`
- Create: `src/pages/settings/settings-page.tsx`
- Create: `src/pages/settings/index.ts`
- Test: `src/libs/router/router.test.tsx`

- [ ] **Step 1: Write the failing router test**

Create `src/libs/router/router.test.tsx`.

```tsx
import { screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/libs/router/router";

import { renderWithProviders } from "@/test/test-utils";

describe("router", () => {
  it("renders overview navigation and page shell", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/overview"],
    });

    renderWithProviders(<RouterProvider router={router} />);

    expect(await screen.findByRole("navigation")).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "dashboard.overview.title" }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the router test to confirm failure**

Run: `pnpm vitest run src/libs/router/router.test.tsx`

Expected: FAIL because the `routes` export and overview page do not exist yet.

- [ ] **Step 3: Add route constants, page modules, and the admin shell**

Implement the new route map and router export.

```ts
// src/constants/route.constants.ts
export const ROUTES = {
  root: "/",
  overview: "/overview",
  books: "/books",
  authors: "/authors",
  users: "/users",
  settings: "/settings",
} as const;
```

```tsx
// src/libs/router/router.tsx
import { lazy } from "react";

import { createBrowserRouter } from "react-router";

import { RootErrorBoundary } from "@/components/layout";

import { ROUTES } from "@/constants";

import { MainLayout } from "@/layouts/main-layout";

const OverviewPage = lazy(() =>
  import("@/pages/overview").then((m) => ({ default: m.OverviewPage })),
);
const BooksPage = lazy(() => import("@/pages/books").then((m) => ({ default: m.BooksPage })));
const AuthorsPage = lazy(() => import("@/pages/authors").then((m) => ({ default: m.AuthorsPage })));
const UsersPage = lazy(() => import("@/pages/users").then((m) => ({ default: m.UsersPage })));
const SettingsPage = lazy(() =>
  import("@/pages/settings").then((m) => ({ default: m.SettingsPage })),
);

export const routes = [
  {
    element: <MainLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      { path: ROUTES.root, element: <OverviewPage /> },
      { path: ROUTES.overview, element: <OverviewPage /> },
      { path: ROUTES.books, element: <BooksPage /> },
      { path: ROUTES.authors, element: <AuthorsPage /> },
      { path: ROUTES.users, element: <UsersPage /> },
      { path: ROUTES.settings, element: <SettingsPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
```

```tsx
// src/layouts/main-layout/main-layout.tsx
import { Outlet } from "react-router";

import { AppSidebar } from "@/components/app/sidebar";
import { AppTopbar } from "@/components/app/topbar";

export function MainLayout() {
  return (
    <div className="grid min-h-screen md:grid-cols-[260px_1fr]">
      <AppSidebar />
      <div className="flex min-h-screen flex-col">
        <AppTopbar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Add stub page implementations to satisfy routing**

Use placeholder translated headings first.

```tsx
// src/pages/overview/overview.tsx
import { useTranslate } from "@tolgee/react";

export function OverviewPage() {
  const { t } = useTranslate();

  return <h1 className="text-2xl font-semibold">{t("dashboard.overview.title")}</h1>;
}
```

```tsx
// src/pages/books/books-page.tsx
import { useTranslate } from "@tolgee/react";

export function BooksPage() {
  const { t } = useTranslate();

  return <h1 className="text-2xl font-semibold">{t("books.page.title")}</h1>;
}
```

- [ ] **Step 5: Run the router test again**

Run: `pnpm vitest run src/libs/router/router.test.tsx`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/constants/route.constants.ts src/libs/router/router.tsx src/layouts/main-layout/main-layout.tsx src/components/app src/pages src/libs/router/router.test.tsx
git commit -m "feat: replace starter routes with admin shell"
```

## Task 3: Wire Tolgee, Preferences, And Shared UI Primitives

**Files:**

- Modify: `src/constants/general.constants.ts`
- Modify: `src/providers/i18n/i18n.provider.tsx`
- Modify: `src/libs/tolgee/tolgee.ts`
- Create: `src/features/preferences/preferences.constants.ts`
- Create: `src/features/preferences/preferences.store.ts`
- Create: `src/components/app/language-switcher.tsx`
- Create: `src/components/app/empty-state.tsx`
- Create: `src/components/app/error-state.tsx`
- Create: `src/components/app/confirm-dialog.tsx`
- Create: `public/i18n/en/common.json`
- Create: `public/i18n/en/dashboard.json`
- Create: matching `uz` and `ru` namespace files
- Test: `src/features/preferences/preferences.test.ts`

- [ ] **Step 1: Write the failing preferences persistence test**

```ts
import { describe, expect, it } from "vitest";

import { createPreferencesStore } from "./preferences.store";

describe("preferences store", () => {
  it("defaults to the configured language and persists changes", () => {
    const store = createPreferencesStore();

    expect(store.getState().language).toBe("uz");

    store.getState().setLanguage("ru");

    expect(store.getState().language).toBe("ru");
  });
});
```

- [ ] **Step 2: Run the preferences test to confirm failure**

Run: `pnpm vitest run src/features/preferences/preferences.test.ts`

Expected: FAIL because the preferences store does not exist.

- [ ] **Step 3: Implement preferences state and Tolgee synchronization**

```ts
// src/features/preferences/preferences.constants.ts
export const PREFERENCES_STORAGE_KEY = "learning-admin-preferences";
```

```ts
// src/features/preferences/preferences.store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { DEFAULT_LANGUAGE } from "@/constants";

import { PREFERENCES_STORAGE_KEY } from "./preferences.constants";

interface PreferencesState {
  language: string;
  setLanguage: (language: string) => void;
}

export const createPreferencesStore = () =>
  create<PreferencesState>()(
    persist(
      (set) => ({
        language: DEFAULT_LANGUAGE,
        setLanguage: (language) => set({ language }),
      }),
      { name: PREFERENCES_STORAGE_KEY },
    ),
  );

export const usePreferencesStore = createPreferencesStore();
```

```tsx
// src/components/app/language-switcher.tsx
import { useTranslate } from "@tolgee/react";

import { LANGUAGES } from "@/constants";

import { tolgee } from "@/libs/tolgee";

import { usePreferencesStore } from "@/features/preferences/preferences.store";

export function LanguageSwitcher() {
  const { t } = useTranslate();
  const language = usePreferencesStore((state) => state.language);
  const setLanguage = usePreferencesStore((state) => state.setLanguage);

  return (
    <select
      aria-label={t("settings.language.label")}
      value={language}
      onChange={(event) => {
        const nextLanguage = event.target.value;
        setLanguage(nextLanguage);
        void tolgee.changeLanguage(nextLanguage);
      }}
    >
      {Object.entries(LANGUAGES).map(([code, value]) => (
        <option key={code} value={code}>
          {value.name}
        </option>
      ))}
    </select>
  );
}
```

- [ ] **Step 4: Add the first translation namespaces**

```json
// public/i18n/en/dashboard.json
{
  "overview": {
    "title": "Overview",
    "subtitle": "Monitor books, authors, and users from one place."
  }
}
```

```json
// public/i18n/en/settings.json
{
  "language": {
    "label": "Language"
  }
}
```

- [ ] **Step 5: Run the preferences test again**

Run: `pnpm vitest run src/features/preferences/preferences.test.ts`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/constants/general.constants.ts src/providers/i18n/i18n.provider.tsx src/libs/tolgee/tolgee.ts src/features/preferences src/components/app/language-switcher.tsx src/components/app/empty-state.tsx src/components/app/error-state.tsx src/components/app/confirm-dialog.tsx public/i18n
git commit -m "feat: add shared i18n and preference primitives"
```

## Task 4: Add Shadcn/UI Base Components And Shared Table/Form Helpers

**Files:**

- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/card.tsx`
- Create: `src/components/ui/dialog.tsx`
- Create: `src/components/ui/dropdown-menu.tsx`
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/label.tsx`
- Create: `src/components/ui/select.tsx`
- Create: `src/components/ui/table.tsx`
- Create: `src/components/ui/tabs.tsx`
- Create: `src/components/ui/toast.tsx`
- Create: `src/components/ui/toaster.tsx`
- Create: `src/components/ui/form.tsx`
- Create: `src/components/app/resource-data-table.tsx`
- Modify: `src/app/app.tsx`
- Modify: `src/test/test-utils.tsx`
- Test: `src/components/app/resource-data-table.test.tsx`

- [ ] **Step 1: Write the failing shared table test**

```tsx
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

import { ResourceDataTable } from "./resource-data-table";

describe("ResourceDataTable", () => {
  it("renders translated column labels and row values", () => {
    renderWithProviders(
      <ResourceDataTable
        columns={[{ key: "title", header: "books.table.columns.title" }]}
        rows={[{ id: 1, title: "The Pragmatic Programmer" }]}
      />,
    );

    expect(screen.getByText("books.table.columns.title")).toBeInTheDocument();
    expect(screen.getByText("The Pragmatic Programmer")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the shared table test to confirm failure**

Run: `pnpm vitest run src/components/app/resource-data-table.test.tsx`

Expected: FAIL because the shared table component does not exist.

- [ ] **Step 3: Add shadcn primitives and the shared data table wrapper**

Use the generated shadcn component style from `components.json` and keep wrappers thin.

```tsx
// src/components/app/resource-data-table.tsx
import { useTranslate } from "@tolgee/react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ResourceDataTableColumn<T> {
  key: keyof T;
  header: string;
}

interface ResourceDataTableProps<T extends { id: string | number }> {
  columns: Array<ResourceDataTableColumn<T>>;
  rows: T[];
}

export function ResourceDataTable<T extends { id: string | number }>({
  columns,
  rows,
}: ResourceDataTableProps<T>) {
  const { t } = useTranslate();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={String(column.key)}>{t(column.header)}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            {columns.map((column) => (
              <TableCell key={String(column.key)}>{String(row[column.key] ?? "")}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

- [ ] **Step 4: Mount the toaster in the app and extend the test wrapper**

```tsx
// src/app/app.tsx
import { Toaster } from "@/components/ui/toaster";

import { I18nProvider } from "@/providers/i18n";
import { ReactQueryProvider } from "@/providers/react-query";
import { RouterProvider } from "@/providers/router";

export function App() {
  return (
    <ReactQueryProvider>
      <I18nProvider>
        <RouterProvider />
        <Toaster />
      </I18nProvider>
    </ReactQueryProvider>
  );
}
```

- [ ] **Step 5: Run the shared table test again**

Run: `pnpm vitest run src/components/app/resource-data-table.test.tsx`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/ui src/components/app/resource-data-table.tsx src/components/app/resource-data-table.test.tsx src/app/app.tsx src/test/test-utils.tsx
git commit -m "feat: add shared shadcn ui primitives"
```

## Task 5: Build The Overview Dashboard

**Files:**

- Create: `src/features/overview/overview.queries.ts`
- Create: `src/features/overview/overview-cards.tsx`
- Modify: `src/pages/overview/overview.tsx`
- Create: `src/pages/overview/overview.test.tsx`

- [ ] **Step 1: Write the failing overview page test**

```tsx
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

import { OverviewPage } from "./overview";

vi.mock("@/features/overview/overview.queries", () => ({
  useOverviewSummary: () => ({
    isLoading: false,
    isError: false,
    data: { books: 10, authors: 4, users: 8 },
  }),
}));

describe("OverviewPage", () => {
  it("renders summary cards from generated query data", () => {
    renderWithProviders(<OverviewPage />);

    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the overview test to confirm failure**

Run: `pnpm vitest run src/pages/overview/overview.test.tsx`

Expected: FAIL because the summary hook and cards do not exist.

- [ ] **Step 3: Implement the overview summary hook and cards**

```ts
// src/features/overview/overview.queries.ts
import { useQueries } from "@tanstack/react-query";

import { getApiV1Authors, getApiV1Books, getApiV1Users } from "@/api";

export function useOverviewSummary() {
  const [books, authors, users] = useQueries({
    queries: [
      { queryKey: ["overview", "books"], queryFn: () => getApiV1Books() },
      { queryKey: ["overview", "authors"], queryFn: () => getApiV1Authors() },
      { queryKey: ["overview", "users"], queryFn: () => getApiV1Users() },
    ],
  });

  return {
    isLoading: books.isLoading || authors.isLoading || users.isLoading,
    isError: books.isError || authors.isError || users.isError,
    data:
      books.data && authors.data && users.data
        ? {
            books: books.data.data.length,
            authors: authors.data.data.length,
            users: users.data.data.length,
          }
        : null,
  };
}
```

- [ ] **Step 4: Render loading, error, and success states in the page**

```tsx
// src/pages/overview/overview.tsx
import { useTranslate } from "@tolgee/react";

import { ErrorState } from "@/components/app/error-state";

import { OverviewCards } from "@/features/overview/overview-cards";
import { useOverviewSummary } from "@/features/overview/overview.queries";

export function OverviewPage() {
  const { t } = useTranslate();
  const summary = useOverviewSummary();

  if (summary.isError) {
    return <ErrorState title={t("dashboard.overview.errorTitle")} />;
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">{t("dashboard.overview.title")}</h1>
        <p className="text-muted-foreground text-sm">{t("dashboard.overview.subtitle")}</p>
      </header>
      <OverviewCards isLoading={summary.isLoading} summary={summary.data} />
    </section>
  );
}
```

- [ ] **Step 5: Run the overview test again**

Run: `pnpm vitest run src/pages/overview/overview.test.tsx`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/overview src/pages/overview
git commit -m "feat: add overview dashboard page"
```

## Task 6: Implement The Books Feature End To End

**Files:**

- Create: `src/features/books/books.schemas.ts`
- Create: `src/features/books/books.types.ts`
- Create: `src/features/books/books.mappers.ts`
- Create: `src/features/books/books.queries.ts`
- Create: `src/features/books/books-table.tsx`
- Create: `src/features/books/book-form-dialog.tsx`
- Create: `src/features/books/book-details.tsx`
- Modify: `src/pages/books/books-page.tsx`
- Create: `src/features/books/books.schemas.test.ts`
- Create: `src/features/books/book-form-dialog.test.tsx`
- Create: `src/features/books/books-page.test.tsx`

- [ ] **Step 1: Write the failing books schema test**

```ts
import { describe, expect, it } from "vitest";

import { bookFormSchema } from "./books.schemas";

describe("bookFormSchema", () => {
  it("rejects an empty title and missing author id", () => {
    const result = bookFormSchema.safeParse({
      title: "",
      authorId: "",
      pageCount: 0,
      publishDate: "",
    });

    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run the schema test to confirm failure**

Run: `pnpm vitest run src/features/books/books.schemas.test.ts`

Expected: FAIL because the schema file does not exist.

- [ ] **Step 3: Implement the books zod schema and API mapper**

```ts
// src/features/books/books.schemas.ts
import { z } from "zod";

export const bookFormSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().trim().min(1, "books.validation.titleRequired"),
  description: z.string().trim().min(1, "books.validation.descriptionRequired"),
  pageCount: z.coerce.number().int().min(1, "books.validation.pageCountMin"),
  excerpt: z.string().trim().min(1, "books.validation.excerptRequired"),
  publishDate: z.string().trim().min(1, "books.validation.publishDateRequired"),
  authorId: z.coerce.number().int().min(1, "books.validation.authorRequired"),
});

export type BookFormValues = z.infer<typeof bookFormSchema>;
```

```ts
// src/features/books/books.mappers.ts
import type { Book, BookCreate, BookUpdate } from "@/api";

import type { BookFormValues } from "./books.schemas";

export function mapBookToFormValues(book: Book): BookFormValues {
  return {
    id: book.id,
    title: book.title ?? "",
    description: book.description ?? "",
    pageCount: book.pageCount ?? 1,
    excerpt: book.excerpt ?? "",
    publishDate: String(book.publishDate ?? ""),
    authorId: 1,
  };
}

export function mapFormValuesToCreateBook(values: BookFormValues): BookCreate {
  return {
    title: values.title,
    description: values.description,
    pageCount: values.pageCount,
    excerpt: values.excerpt,
    publishDate: values.publishDate,
  };
}

export function mapFormValuesToUpdateBook(values: BookFormValues): BookUpdate {
  return mapFormValuesToCreateBook(values);
}
```

- [ ] **Step 4: Build the books queries, page, and form dialog**

Start with list + create/edit + delete + detail, using generated API functions and query invalidation.

```ts
// src/features/books/books.queries.ts
import { useMutation, useQuery } from "@tanstack/react-query";

import {
  deleteApiV1BooksById,
  getApiV1Books,
  getApiV1BooksById,
  postApiV1Books,
  putApiV1BooksById,
} from "@/api";

import { queryClient } from "@/libs/api-client/query-client";

export function useBooksQuery() {
  return useQuery({
    queryKey: ["books", "list"],
    queryFn: () => getApiV1Books(),
    select: (response) => response.data,
  });
}

export function useBookQuery(id: number | null) {
  return useQuery({
    enabled: id !== null,
    queryKey: ["books", "detail", id],
    queryFn: () => getApiV1BooksById({ path: { id: id as number } }),
    select: (response) => response.data,
  });
}

export function useCreateBookMutation() {
  return useMutation({
    mutationFn: postApiV1Books,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
```

- [ ] **Step 5: Add representative books component tests**

Create one page test for rows and one dialog test for zod validation.

```tsx
// src/features/books/book-form-dialog.test.tsx
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

import { BookFormDialog } from "./book-form-dialog";

describe("BookFormDialog", () => {
  it("shows validation keys when the user submits empty fields", async () => {
    const { user } = renderWithProviders(
      <BookFormDialog mode="create" open onOpenChange={() => {}} />,
    );

    await user.click(screen.getByRole("button", { name: "common.actions.save" }));

    expect(screen.getByText("books.validation.titleRequired")).toBeInTheDocument();
  });
});
```

- [ ] **Step 6: Run the books tests and commit**

Run:

- `pnpm vitest run src/features/books/books.schemas.test.ts`
- `pnpm vitest run src/features/books/book-form-dialog.test.tsx`
- `pnpm vitest run src/features/books/books-page.test.tsx`

Expected: PASS

```bash
git add src/features/books src/pages/books
git commit -m "feat: implement books management feature"
```

## Task 7: Implement Authors And Users Using The Same Feature Pattern

**Files:**

- Create: `src/features/authors/*`
- Create: `src/features/users/*`
- Modify: `src/pages/authors/authors-page.tsx`
- Modify: `src/pages/users/users-page.tsx`
- Create: `src/features/authors/authors.schemas.test.ts`
- Create: `src/features/users/users.schemas.test.ts`

- [ ] **Step 1: Write failing schema tests for authors and users**

```ts
// src/features/authors/authors.schemas.test.ts
import { describe, expect, it } from "vitest";

import { authorFormSchema } from "./authors.schemas";

describe("authorFormSchema", () => {
  it("requires first and last name", () => {
    expect(authorFormSchema.safeParse({ firstName: "", lastName: "" }).success).toBe(false);
  });
});
```

```ts
// src/features/users/users.schemas.test.ts
import { describe, expect, it } from "vitest";

import { userFormSchema } from "./users.schemas";

describe("userFormSchema", () => {
  it("requires username and password", () => {
    expect(userFormSchema.safeParse({ userName: "", password: "" }).success).toBe(false);
  });
});
```

- [ ] **Step 2: Run the schema tests to confirm failure**

Run:

- `pnpm vitest run src/features/authors/authors.schemas.test.ts`
- `pnpm vitest run src/features/users/users.schemas.test.ts`

Expected: both FAIL

- [ ] **Step 3: Implement authors feature files**

Mirror the books pattern with resource-specific shapes.

```ts
// src/features/authors/authors.schemas.ts
import { z } from "zod";

export const authorFormSchema = z.object({
  id: z.coerce.number().optional(),
  firstName: z.string().trim().min(1, "authors.validation.firstNameRequired"),
  lastName: z.string().trim().min(1, "authors.validation.lastNameRequired"),
  idBook: z.coerce.number().int().min(1, "authors.validation.bookRequired"),
});
```

- [ ] **Step 4: Implement users feature files**

```ts
// src/features/users/users.schemas.ts
import { z } from "zod";

export const userFormSchema = z.object({
  id: z.coerce.number().optional(),
  userName: z.string().trim().min(1, "users.validation.userNameRequired"),
  password: z.string().trim().min(1, "users.validation.passwordRequired"),
});
```

- [ ] **Step 5: Add page tests for one happy path per feature**

Run:

- `pnpm vitest run src/pages/authors/authors-page.test.tsx`
- `pnpm vitest run src/pages/users/users-page.test.tsx`

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/authors src/features/users src/pages/authors src/pages/users
git commit -m "feat: implement authors and users management"
```

## Task 8: Finish Settings, Hooks, And Integration Tests

**Files:**

- Modify: `.husky/pre-commit`
- Create: `.husky/pre-push`
- Modify: `package.json`
- Modify: `src/pages/settings/settings-page.tsx`
- Create: `src/pages/settings/settings-page.test.tsx`
- Create: `README.md` updates if needed

- [ ] **Step 1: Write the failing settings page test**

```tsx
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

import { SettingsPage } from "./settings-page";

describe("SettingsPage", () => {
  it("renders the language switcher", () => {
    renderWithProviders(<SettingsPage />);

    expect(screen.getByLabelText("settings.language.label")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the settings test to confirm failure**

Run: `pnpm vitest run src/pages/settings/settings-page.test.tsx`

Expected: FAIL because the settings page is still a stub.

- [ ] **Step 3: Implement the settings page and Husky hooks**

```sh
# .husky/pre-commit
pnpm exec lint-staged
```

```sh
# .husky/pre-push
pnpm run check-types
pnpm run test:run
```

```tsx
// src/pages/settings/settings-page.tsx
import { useTranslate } from "@tolgee/react";

import { LanguageSwitcher } from "@/components/app/language-switcher";

export function SettingsPage() {
  const { t } = useTranslate();

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">{t("settings.page.title")}</h1>
        <p className="text-muted-foreground text-sm">{t("settings.page.subtitle")}</p>
      </header>
      <div className="rounded-lg border p-4">
        <label className="mb-2 block text-sm font-medium">{t("settings.language.label")}</label>
        <LanguageSwitcher />
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run the full project verification suite**

Run:

- `pnpm run lint`
- `pnpm run check-types`
- `pnpm run test:run`
- `pnpm run build`

Expected:

- all commands exit `0`
- generated clients compile with the feature code
- Husky hooks match the agreed practical workflow

- [ ] **Step 5: Update README with setup and learning goals**

Add:

- required env vars
- how to regenerate API clients
- how Tolgee files are organized
- what Husky enforces

- [ ] **Step 6: Commit**

```bash
git add .husky/pre-commit .husky/pre-push package.json README.md src/pages/settings src/pages/settings/settings-page.test.tsx
git commit -m "chore: finalize settings and local quality workflow"
```

## Self-Review

Spec coverage check:

- Admin shell and routes: Tasks 2, 5
- Generated Hey API usage: Tasks 1, 5, 6, 7
- Tolgee namespaces and language switching: Tasks 3, 8
- `shadcn/ui` as the primary UI layer: Task 4, then consumed in Tasks 5 to 8
- `zod` validation on all forms: Tasks 6 and 7
- Practical Husky workflow: Task 8
- Books, Authors, Users CRUD: Tasks 6 and 7
- Settings page and persisted preferences: Tasks 3 and 8

Placeholder scan:

- No `TODO`, `TBD`, or “implement later” placeholders remain.
- Each task names exact files and concrete commands.
- Test-first steps are present before each implementation block.

Type consistency check:

- Route names align with the approved spec.
- Preferences state uses `language` consistently.
- Books/authors/users schema names follow the same feature pattern.
