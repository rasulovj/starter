import { defineConfig } from "@hey-api/openapi-ts";

const swaggerApiUrl = process.env.APP_SWAGGER_API_URL;

if (!swaggerApiUrl) {
  throw new Error("APP_SWAGGER_API_URL environment variable is not set");
}

export default defineConfig({
  input: swaggerApiUrl,
  output: {
    format: "prettier",
    lint: "eslint",
    path: "./src/api",
  },
  plugins: [
    {
      name: "@hey-api/client-axios",
      runtimeConfigPath: "../libs/api-client/api-client",
    },
    "@hey-api/schemas",
    "zod",
    {
      dates: true,
      name: "@hey-api/transformers",
    },
    {
      enums: "javascript",
      name: "@hey-api/typescript",
    },
    {
      name: "@hey-api/sdk",
      transformer: true,
      validator: true,
    },
    {
      name: "@tanstack/react-query",
      exportFromIndex: true,
      useQuery: true,
      queryKeys: {
        tags: true,
      },
      mutationOptions: {
        name: "use{{name}}Mutation",
      },
    },
  ],
});
