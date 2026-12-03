#!/usr/bin/env node
/**
 * Deterministic DTCG 2025.10 Resolver-Driven Token Validator & CSS / TypeScript Compiler
 * Usage: node scripts/compile-tokens.mjs
 *
 * 1. Reads `src/tokens/design-system.resolver.json` (W3C DTCG Resolver Module 2025.10).
 * 2. Parses DTCG JSON sets (`$value`, inherited `$type`, `$description`, `$deprecated`).
 * 3. Validates every `{group.token}` alias reference (catching missing targets & cycles).
 * 4. Enforces semantic-tier purity (rejects hardcoded literals in semantic sets).
 * 5. Emits:
 *    - `src/generated/tokens.css` (Canonical `@layer` order + `@layer tokens` with `:root`,
 *      OS `@media (prefers-color-scheme: dark)`, `[data-theme="dark"]`, `forced-colors`, & `prefers-reduced-motion`)
 *    - `src/generated/tokens.d.ts` (TypeScript `DesignTokenCssVar` & `CssVarReference` types)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TOKENS_DIR = path.join(ROOT, "src", "tokens");
const OUT_DIR = path.join(ROOT, "src", "generated");

const ALIAS_RE = /^\{([a-zA-Z0-9_.-]+)\}$/;

function toKebab(segment) {
  return segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function dotPathToCssVar(dotPath) {
  return "--" + dotPath.split(".").map(toKebab).join("-");
}

/**
 * Flattens a nested DTCG JSON object into a Map<dotPath, { path, cssVar, value, type, description, deprecated }>.
 */
export function flattenDtcgTree(obj, prefix = [], inheritedType = undefined, out = new Map()) {
  const currentType = obj.$type ?? inheritedType;

  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith("$")) continue;
    const nextPath = [...prefix, key];
    if (val && typeof val === "object" && "$value" in val) {
      const dotPath = nextPath.join(".");
      const tokenType = val.$type ?? currentType;
      if (!tokenType) {
        throw new Error(`DTCG Validation Error: Token "${dotPath}" is missing an explicit or inherited "$type".`);
      }
      out.set(dotPath, {
        path: dotPath,
        cssVar: dotPathToCssVar(dotPath),
        value: String(val.$value),
        type: tokenType,
        description: val.$description ?? "",
        deprecated: val.$deprecated ?? false,
      });
    } else if (val && typeof val === "object") {
      flattenDtcgTree(val, nextPath, currentType, out);
    }
  }
  return out;
}

/**
 * Validates aliases (existence + cycle detection) and converts `{a.b.c}` -> `var(--a-b-c)`.
 */
export function resolveTokenMap(combinedMap, semanticKeys = new Set()) {
  const resolved = new Map();

  function verifyNoCycle(dotPath, chain = new Set()) {
    if (chain.has(dotPath)) {
      throw new Error(`Circular token alias detected: ${[...chain, dotPath].join(" -> ")}`);
    }
    const entry = combinedMap.get(dotPath);
    if (!entry) {
      throw new Error(`Dangling token alias "{${dotPath}}" — target token does not exist.`);
    }
    const match = entry.value.match(ALIAS_RE);
    if (match) {
      const nextChain = new Set(chain);
      nextChain.add(dotPath);
      return verifyNoCycle(match[1], nextChain);
    }
    return entry.value;
  }

  for (const [dotPath, entry] of combinedMap.entries()) {
    const match = entry.value.match(ALIAS_RE);
    if (semanticKeys.has(dotPath) && !match) {
      throw new Error(`Semantic Purity Error: "${dotPath}" hardcodes "${entry.value}" instead of aliasing a primitive.`);
    }
    const terminalValue = verifyNoCycle(dotPath);
    const cssValue = match ? `var(${dotPathToCssVar(match[1])})` : entry.value;
    resolved.set(dotPath, { ...entry, cssValue, terminalValue });
  }

  return resolved;
}

/**
 * Loads token sets defined in `design-system.resolver.json` for a given theme context (`light` | `dark`).
 */
function loadResolverContext(resolver, contextName) {
  const setNames = resolver.modifiers?.theme?.contexts?.[contextName];
  if (!Array.isArray(setNames) || setNames.length === 0) {
    throw new Error(`Resolver Error: Missing theme context "${contextName}" in design-system.resolver.json`);
  }

  const combined = new Map();
  const semanticKeys = new Set();
  const primitiveKeys = new Set();

  for (const setName of setNames) {
    const setDef = resolver.sets?.[setName];
    if (!setDef || !Array.isArray(setDef.sources)) {
      throw new Error(`Resolver Error: Unknown token set "${setName}"`);
    }
    const isPrimitive = setName === "primitives";
    for (const relSource of setDef.sources) {
      const absSource = path.resolve(TOKENS_DIR, relSource);
      const parsed = JSON.parse(fs.readFileSync(absSource, "utf8"));
      const flat = flattenDtcgTree(parsed);
      for (const [k, v] of flat.entries()) {
        combined.set(k, v);
        if (isPrimitive) primitiveKeys.add(k);
        else semanticKeys.add(k);
      }
    }
  }

  return { resolved: resolveTokenMap(combined, semanticKeys), primitiveKeys, semanticKeys };
}

function buildFiles() {
  const resolverPath = path.join(TOKENS_DIR, "design-system.resolver.json");
  const resolver = JSON.parse(fs.readFileSync(resolverPath, "utf8"));

  const lightCtx = loadResolverContext(resolver, "light");
  const darkCtx = loadResolverContext(resolver, "dark");

  const darkOverrides = [];
  for (const dotPath of darkCtx.semanticKeys) {
    const token = darkCtx.resolved.get(dotPath);
    darkOverrides.push(`${token.cssVar}: ${token.cssValue};`);
  }

  const cssLines = [
    "/* AUTO-GENERATED BY scripts/compile-tokens.mjs — DO NOT EDIT MANUALLY */",
    "/* Source of truth: src/tokens/design-system.resolver.json (W3C DTCG 2025.10) */",
    "",
    "@layer reset, tokens, base, layout, primitives, patterns, states, motion, utilities;",
    "",
    "@layer tokens {",
    "  :root,",
    '  [data-theme="light"] {',
    "    color-scheme: light;",
  ];

  for (const token of lightCtx.resolved.values()) {
    const comment = token.description ? ` /* ${token.description} */` : "";
    cssLines.push(`    ${token.cssVar}: ${token.cssValue};${comment}`);
  }
  cssLines.push("  }", "");

  cssLines.push("  @media (prefers-color-scheme: dark) {");
  cssLines.push('    :root:not([data-theme="light"]) {');
  cssLines.push("      color-scheme: dark;");
  for (const line of darkOverrides) {
    cssLines.push(`      ${line}`);
  }
  cssLines.push("    }");
  cssLines.push("  }", "");

  cssLines.push('  [data-theme="dark"] {');
  cssLines.push("    color-scheme: dark;");
  for (const line of darkOverrides) {
    cssLines.push(`    ${line}`);
  }
  cssLines.push("  }", "");

  cssLines.push("  @media (forced-colors: active) {");
  cssLines.push("    :root {");
  cssLines.push("      --color-surface-canvas: Canvas;");
  cssLines.push("      --color-surface-raised: Canvas;");
  cssLines.push("      --color-surface-floating: Canvas;");
  cssLines.push("      --color-text-primary: CanvasText;");
  cssLines.push("      --color-text-muted: CanvasText;");
  cssLines.push("      --color-border-subtle: CanvasText;");
  cssLines.push("      --color-border-control: ButtonBorder;");
  cssLines.push("      --color-border-focus: Highlight;");
  cssLines.push("    }");
  cssLines.push("  }", "");

  cssLines.push("  @media (prefers-reduced-motion: reduce) {");
  cssLines.push("    :root {");
  cssLines.push("      --duration-press: 0.01ms;");
  cssLines.push("      --duration-hover: 80ms;");
  cssLines.push("      --duration-micro: 80ms;");
  cssLines.push("      --duration-exit: 80ms;");
  cssLines.push("      --duration-enter: 100ms;");
  cssLines.push("    }");
  cssLines.push("  }");
  cssLines.push("}", "");

  const allCssVars = Array.from(lightCtx.resolved.values()).map((t) => t.cssVar);
  const dtsLines = [
    "// AUTO-GENERATED BY scripts/compile-tokens.mjs — DO NOT EDIT MANUALLY",
    "export type DesignTokenCssVar =",
    ...allCssVars.map((v, i) => `  | "${v}"${i === allCssVars.length - 1 ? ";" : ""}`),
    "",
    "export type CssVarReference = `var(${DesignTokenCssVar})`;",
    "",
  ];

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, "tokens.css"), cssLines.join("\n"), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, "tokens.d.ts"), dtsLines.join("\n"), "utf8");

  console.log(
    `Compiled ${lightCtx.primitiveKeys.size} primitive + ${lightCtx.semanticKeys.size} semantic tokens -> src/generated/tokens.css & tokens.d.ts`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildFiles();
}
