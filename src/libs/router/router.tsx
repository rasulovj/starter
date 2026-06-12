import { lazy } from "react";

import { type RouteObject, createBrowserRouter } from "react-router";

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

export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      {
        path: ROUTES.root,
        element: <OverviewPage />,
      },
      {
        path: ROUTES.overview,
        element: <OverviewPage />,
      },
      {
        path: ROUTES.books,
        element: <BooksPage />,
      },
      {
        path: ROUTES.authors,
        element: <AuthorsPage />,
      },
      {
        path: ROUTES.users,
        element: <UsersPage />,
      },
      {
        path: ROUTES.settings,
        element: <SettingsPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
