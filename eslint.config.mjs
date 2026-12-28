import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored upstream React Bits source is kept verbatim for previews and code reference.
    "app/lab/react-bits/**",
    // Vendored GSAP runtime is the official minified build used by WHAT I DO.
    "public/v13/js/gsap.min.js",
  ]),
]);

export default eslintConfig;
