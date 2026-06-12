import { render, screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { routes } from "@/libs/router/router";

vi.mock("@tolgee/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tolgee/react")>();
  return {
    ...actual,
    useTranslate: () => ({
      t: (key: string) => key,
    }),
  };
});

describe("router", () => {
  it("renders overview navigation and page shell", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/overview"],
    });

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole("navigation")).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "dashboard.overview.title" }),
    ).toBeInTheDocument();
  });
});
