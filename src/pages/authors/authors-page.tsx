import { useTranslate } from "@tolgee/react";

import { useGetApiV1AuthorsQuery } from "@/api";

import { PageHeader } from "@/components/app/page-header";

export function AuthorsPage() {
  const { t } = useTranslate("authors");
  const authorsQuery = useGetApiV1AuthorsQuery();

  return (
    <section className="space-y-6">
      <PageHeader title={t("page.title")} description={t("page.description")} />

      {authorsQuery.isLoading ? (
        <p className="text-sm text-neutral-500">Loading authors...</p>
      ) : null}
      {authorsQuery.isError ? (
        <p className="text-sm text-red-600">Failed to load authors from API.</p>
      ) : null}

      {!authorsQuery.isLoading && !authorsQuery.isError ? (
        <div className="rounded-lg border">
          <ul className="divide-y">
            {authorsQuery.data?.slice(0, 10).map((author) => (
              <li key={author.id} className="space-y-1 p-4">
                <p className="font-medium">
                  {[author.firstName, author.lastName].filter(Boolean).join(" ") ||
                    `Author #${author.id}`}
                </p>
                <p className="text-sm text-neutral-500">Book ID: {author.idBook ?? "Unknown"}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
