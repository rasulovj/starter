import { Suspense } from "react";

import { Outlet } from "react-router";

import { AppSidebar } from "@/components/app/sidebar";
import { AppTopbar } from "@/components/app/topbar";

export function MainLayout() {
  return (
    <div className="bg-muted/30 grid min-h-screen md:grid-cols-[260px_1fr]">
      <AppSidebar />
      <div className="flex min-h-screen flex-col">
        <AppTopbar />
        <main className="flex-1 p-6">
          <Suspense fallback={<div className="text-muted-foreground text-sm">loading.page</div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
