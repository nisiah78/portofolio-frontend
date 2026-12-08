#!/usr/bin/env node
/**
 * Rewrites the top of the EN and FR CV bundles (header, profile, skills and the
 * recent experiences) from scripts/cv-content.mjs. The German bundle is then
 * derived from EN by `npm run cv:generate-de`, which maps the same block via
 * cv-de-translations.mjs.
 *
 *   node scripts/update-cv-content.mjs && npm run cv:render -- en fr && npm run cv:generate-de
 */
import { join } from "node:path";
import { CV_FILES, root, rewriteBundle } from "./cv-bundler.mjs";
import { topHtml } from "./cv-content.mjs";

const START = "<!-- ============ HEADER ============ -->";
const END = "<!-- Pulse -->";

for (const locale of ["en", "fr"]) {
  const path = join(root, CV_FILES[locale].html);
  rewriteBundle(path, path, (template) => {
    const start = template.indexOf(START);
    const end = template.indexOf(END);
    if (start < 0 || end < start) throw new Error(`[${locale}] markers not found`);
    return template.slice(0, start) + topHtml(locale) + template.slice(end);
  });
  console.log(`[${locale}] updated ${CV_FILES[locale].html}`);
}
