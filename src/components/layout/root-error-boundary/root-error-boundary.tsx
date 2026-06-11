import { useTranslate } from "@tolgee/react";
import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/constants";

export function RootErrorBoundary() {
  const { t } = useTranslate();

  const error = useRouteError();
  const navigate = useNavigate();

  let errorMessage: string;
  let errorStatus: number | undefined;

  if (isRouteErrorResponse(error)) {
    errorStatus = error.status;
    errorMessage = error.statusText || error.data?.message;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    errorMessage = t("error.unknown");
  }

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate(ROUTES.root);
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4 text-center">
        {errorStatus && <h1 className="text-muted-foreground text-6xl">{errorStatus}</h1>}

        <h2 className="text-2xl font-bold text-white">
          {errorStatus === 404 ? t("error.notFound") : t("error.somethingWentWrong")}
        </h2>

        <p className="text-muted-foreground">{errorMessage}</p>

        <div className="flex justify-center gap-2">
          <Button onClick={handleGoBack} variant="outline">
            {t("label.goBack")}
          </Button>

          <Button onClick={handleGoHome}>{t("label.goHome")}</Button>
        </div>
      </div>
    </div>
  );
}
