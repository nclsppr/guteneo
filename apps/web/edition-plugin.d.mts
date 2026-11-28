import type { Plugin } from "vite";

export type WebEdition = "guteneo" | "vbs";
export const EDITION_STYLESHEET: "virtual:guteneo-edition.css";
export const EDITIONS: readonly WebEdition[];
export function resolveEdition(value: string | undefined): WebEdition;
export function editionPublicFiles(edition: WebEdition): Map<string, string>;
export function transformEditionHtml(html: string, edition: WebEdition): string;
export function editionPlugin(edition: WebEdition): Plugin;
