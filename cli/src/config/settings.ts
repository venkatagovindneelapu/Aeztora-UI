import { createRequire } from "node:module";

const own = createRequire(import.meta.url)("../../package.json") as { name: string; version: string; homepage: string };

/** The word people type after npx. It is the package name, so renaming the package renames every message. */
export const command = own.name;
export const version = own.version;

/** The website is also where the files come from. AEZTORA_REGISTRY points somewhere else for testing. */
export const siteUrl = (process.env.AEZTORA_REGISTRY || own.homepage).replace(/\/$/, "");
export const itemUrl = (name: string) => `${siteUrl}/r/${name}.json`;
