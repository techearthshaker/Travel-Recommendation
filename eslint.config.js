import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "test-results/", "playwright-report/", "public/"] },
  js.configs.recommended,
  {
    files: ["contact.js", "hub.js", "signup.js", "print.js", "ab.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
  },
  {
    files: ["go/**/*.js", "travel_recommendation.js", "search.js"],
    languageOptions: { sourceType: "module", globals: globals.browser },
  },
  {
    files: ["*.config.js", "eslint.config.js", "tests/**/*.js", "scripts/**/*.js", "api/**/*.js"],
    languageOptions: { globals: globals.node },
  },
  {
    // Playwright specs run in Node, but page.evaluate() callbacks run in the browser.
    files: ["tests/**/*.spec.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    rules: {
      eqeqeq: ["error", "always"],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
];
