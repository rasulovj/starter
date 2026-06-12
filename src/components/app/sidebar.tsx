import { useTranslate } from "@tolgee/react";
import { NavLink } from "react-router";

import { ROUTES } from "@/constants";

const navigationItems = [
  { href: ROUTES.overview, labelKey: "navigation.overview" },
  { href: ROUTES.books, labelKey: "navigation.books" },
  { href: ROUTES.authors, labelKey: "navigation.authors" },
  { href: ROUTES.users, labelKey: "navigation.users" },
  { href: ROUTES.settings, labelKey: "navigation.settings" },
];

export function AppSidebar() {
  const { t } = useTranslate("common");

  return (
    <aside className="border-sidebar-border bg-sidebar text-sidebar-foreground border-r px-4 py-6">
      <div className="mb-8 px-2">
        <p className="text-muted-foreground text-sm font-medium tracking-[0.2em] uppercase">
          {t("app.brand")}
        </p>
      </div>

      <nav aria-label={t("navigation.label")} className="flex flex-col gap-1">
        {navigationItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              [
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              ].join(" ")
            }
          >
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
