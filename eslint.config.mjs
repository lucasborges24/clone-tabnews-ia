import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";

// funções do `vi` que criam mocks, stubs ou espiões
const MOCKS_PROIBIDOS = [
  "mock",
  "doMock",
  "fn",
  "spyOn",
  "stubGlobal",
  "stubEnv",
  "mocked",
  "importMock",
];

const eslintConfig = defineConfig([
  // regras recomendadas do javascript (doc do ESLint 9)
  {
    files: ["**/*.{js,mjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // regras do vitest só nos arquivos de teste
  {
    files: ["tests/**/*.js"],
    ...vitest.configs.recommended,
  },
  // AGENTS.md: testes e2e usam servidor e banco de verdade, sem mocks
  {
    files: ["tests/**/*.js"],
    rules: {
      "vitest/no-mocks-import": "error",
      "no-restricted-properties": [
        "error",
        ...MOCKS_PROIBIDOS.map((property) => ({
          object: "vi",
          property,
          message:
            "não use mocks nos testes: e2e acessa servidor e banco de verdade (AGENTS.md).",
        })),
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
