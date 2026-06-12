import { useTranslate } from "@tolgee/react";

import { useGetApiV1BooksQuery } from "@/api";

import { PageHeader } from "@/components/app/page-header";

export function BooksPage() {
  const { t } = useTranslate("books");
  const booksQuery = useGetApiV1BooksQuery({
    responseValidator: undefined,
  });

  return (
    <section className="space-y-6">
      <PageHeader title={t("page.title")} description={t("page.description")} />

      {booksQuery.isLoading ? <p className="text-sm text-neutral-500">Loading books...</p> : null}
      {booksQuery.isError ? (
        <p className="text-sm text-red-600">Failed to load books from API.</p>
      ) : null}

      {!booksQuery.isLoading && !booksQuery.isError ? (
        <div className="rounded-lg border">
          <ul className="divide-y">
            {booksQuery.data?.slice(0, 10).map((book) => (
              <li key={book.id} className="space-y-1 p-4">
                <p className="font-medium">{book.title || `Book #${book.id}`}</p>
                <p className="text-sm text-neutral-500">
                  {book.description || "No description available."}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
