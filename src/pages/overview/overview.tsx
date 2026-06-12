import { useTranslate } from "@tolgee/react";

import { useGetApiV1AuthorsQuery, useGetApiV1BooksQuery, useGetApiV1UsersQuery } from "@/api";

import { PageHeader } from "@/components/app/page-header";

export function OverviewPage() {
  const { t } = useTranslate("dashboard");
  const booksQuery = useGetApiV1BooksQuery({
    // Fake REST API date fields do not match the generated zod validator consistently.
    responseValidator: undefined,
  });
  const authorsQuery = useGetApiV1AuthorsQuery();
  const usersQuery = useGetApiV1UsersQuery();

  const isLoading = booksQuery.isLoading || authorsQuery.isLoading || usersQuery.isLoading;
  const isError = booksQuery.isError || authorsQuery.isError || usersQuery.isError;

  return (
    <section className="space-y-6">
      <PageHeader title={t("overview.title")} />

      {isLoading ? <p className="text-sm text-neutral-500">Loading dashboard data...</p> : null}
      {isError ? (
        <p className="text-sm text-red-600">Failed to load dashboard data from API.</p>
      ) : null}

      {!isLoading && !isError ? (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-neutral-500">Books</p>
            <p className="mt-2 text-3xl font-semibold">{booksQuery.data?.length ?? 0}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-neutral-500">Authors</p>
            <p className="mt-2 text-3xl font-semibold">{authorsQuery.data?.length ?? 0}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-neutral-500">Users</p>
            <p className="mt-2 text-3xl font-semibold">{usersQuery.data?.length ?? 0}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
