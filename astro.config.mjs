// @ts-check
import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";

export default defineConfig({
  // Testseite auf GitHub Pages: der Workflow setzt SITE_URL (https://loeres-ger.github.io)
  // und BASE_PATH (/platform-kornwestheim). Lokal und später auf der eigenen Domain: leer.
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || "/",
  vite: { plugins: [yaml()] },
  // format "file": /karte liegt als karte.html im Build. Die .htaccess liefert sie unter /karte aus,
  // ohne Schrägstrich am Ende (so wie die Canonicals).
  build: { inlineStylesheets: "always", format: "file" },
  trailingSlash: "never",
});
