// Types for markdown.mjs, read by TypeScript in place of guessing them from the JavaScript
// (it took obsidianMath, which sets this.parser, for a class).
import type { Root as Html } from 'hast';
import type { Root as Markdown } from 'mdast';
import type { Plugin } from 'unified';

export const obsidianMath: Plugin<[], Markdown>;
export const lineBreaks: Plugin<[], Markdown>;
export const mermaidBlocks: Plugin<[], Markdown>;
export const obsidian: Plugin<[options?: { notesDir?: string }], Html>;
export const tidyLinksAndImages: Plugin<[options?: { home?: string }], Html>;
export function wikiTargets(value: string): string[];
