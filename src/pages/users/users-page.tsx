import { useTranslate } from "@tolgee/react";

import { useGetApiV1UsersQuery } from "@/api";

import { PageHeader } from "@/components/app/page-header";

export function UsersPage() {
  const { t } = useTranslate("users");
  const usersQuery = useGetApiV1UsersQuery();

  return (
    <section className="space-y-6">
      <PageHeader title={t("page.title")} description={t("page.description")} />

      {usersQuery.isLoading ? <p className="text-sm text-neutral-500">Loading users...</p> : null}
      {usersQuery.isError ? (
        <p className="text-sm text-red-600">Failed to load users from API.</p>
      ) : null}

      {!usersQuery.isLoading && !usersQuery.isError ? (
        <div className="rounded-lg border">
          <ul className="divide-y">
            {usersQuery.data?.slice(0, 10).map((user) => (
              <li key={user.id} className="space-y-1 p-4">
                <p className="font-medium">{user.userName || `User #${user.id}`}</p>
                <p className="text-sm text-neutral-500">ID: {user.id ?? "Unknown"}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
