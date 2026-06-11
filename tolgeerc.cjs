const apiKey = process.env.APP_TOLGEE_API_KEY;
const apiUrl = process.env.APP_TOLGEE_API_URL || "http://localhost:8085";

module.exports = {
  apiUrl: apiUrl,
  apiKey: apiKey,

  format: "JSON_TOLGEE",

  pull: {
    path: "./public/i18n",
  },
};
