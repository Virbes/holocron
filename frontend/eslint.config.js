import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist",
      "node_modules",
      "public",
      "src/components/**",
      "src/data/**",
      "src/layouts/**",
      "src/lib/**",
      "src/modules/**",
      "src/types/**",
      "src/hooks/use-appearance.tsx",
      "src/hooks/use-initials.tsx",
      "src/hooks/use-mobile.tsx",
      "src/hooks/use-mobile-navigation.ts",
      "src/hooks/useToast.ts",
      "src/hooks/useToggle.ts",
      "src/utils/index.ts",
      "src/utils/stringUtils.ts",
      "src/utils/timeUtil.ts",
      "src/api/generated/**",
    ],
  },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/api/client.ts", "src/api/generated/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='fetch']",
          message: "Usa el cliente de src/api/client.ts.",
        },
      ],
    },
  },
);
