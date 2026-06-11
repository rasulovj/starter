import { I18nProvider } from "@/providers/i18n";
import { ReactQueryProvider } from "@/providers/react-query";
import { RouterProvider } from "@/providers/router";

export function App() {
  return (
    <ReactQueryProvider>
      <I18nProvider>
        <RouterProvider />
      </I18nProvider>
    </ReactQueryProvider>
  );
}
