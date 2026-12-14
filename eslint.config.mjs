import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const noRawHeadings = {
  selector: "JSXOpeningElement[name.name=/^h[1-6]$/]",
  message: "Use <Heading> from components/typography.tsx.",
};
const noPageWidths = {
  selector:
    "JSXAttribute[name.name='className'] Literal[value=/(^|\\s)container(\\s|$)/]",
  message: "Use <Section> or <PageShell> from components/layout.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The structure rules from AGENTS.md that a linter can check.
  {
    files: ["app/**/*.tsx", "components/**/*.tsx"],
    ignores: ["app/_old/**", "components/ui/**", "components/typography.tsx"],
    rules: { "no-restricted-syntax": ["error", noRawHeadings, noPageWidths] },
  },
  {
    files: ["components/layout/**/*.tsx"],
    rules: { "no-restricted-syntax": ["error", noRawHeadings] },
  },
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
