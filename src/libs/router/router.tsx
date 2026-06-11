import { lazy } from "react";

import { createBrowserRouter } from "react-router";

import { RootErrorBoundary } from "@/components/layout";

import { ROUTES } from "@/constants";

import { MainLayout } from "@/layouts/main-layout";

const Home = lazy(() => import("@/pages/home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("@/pages/about").then((m) => ({ default: m.About })));

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      {
        path: ROUTES.root,
        element: <Home />,
      },
      {
        path: ROUTES.about,
        element: <About />,
      },
    ],
  },
]);
