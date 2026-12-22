// Full-colour Journal illustrations and the original single-colour fallback library
// share note IDs or work/<slug> keys. Both are resolved at build time.
const illustrations = import.meta.glob<string>('/src/art/**/*.svg', {
  query: '?raw', import: 'default', eager: true,
});

export function journalCover(id: string): string | undefined {
  return illustrations[`/src/art/${id}.svg`];
}

const files = import.meta.glob('/content/covers/**/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export interface CoverArt {
  viewBox: string;
  inner: string;
}

const ROOT = /^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/;
const ALLOWED_PAINT = /^(none|currentColor)$/i;

function read(path: string, text: string): CoverArt {
  const m = text.match(ROOT);
  if (!m) throw new Error(`${path}: not a single <svg>…</svg> drawing`);
  const viewBox = m[1].match(/viewBox="([^"]+)"/)?.[1];
  if (!viewBox) throw new Error(`${path}: the <svg> has no viewBox (draw on viewBox="0 0 240 140")`);
  if (viewBox.trim() !== '0 0 240 140') console.warn(`[covers] ${path}: viewBox is "${viewBox}", covers are drawn on "0 0 240 140"`);
  // scripts and event handlers never reach the page
  const inner = m[2].replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son[a-z]+="[^"]*"/gi, '');
  // a fixed colour stays that colour instead of turning gold
  for (const [, , value] of inner.matchAll(/\s(fill|stroke)="([^"]*)"/g)) {
    if (!ALLOWED_PAINT.test(value)) console.warn(`[covers] ${path}: colour "${value}" will not follow the cover's gold; use currentColor`);
  }
  return { viewBox, inner };
}

const art = new Map<string, CoverArt>();
for (const [path, text] of Object.entries(files)) {
  art.set(path.replace('/content/covers/', '').replace(/\.svg$/, ''), read(path, text));
}

/** The drawing for a note (its file name) or a piece of work ('work/<slug>'), if it has one. */
export const coverArt = (noteId: string) => art.get(noteId);

let checked = false;
/** Warns once about a cover file whose name matches no note or listed work (a typo, or a rename). */
export function checkCovers(ids: string[]) {
  if (checked) return;
  checked = true;
  const known = new Set(ids);
  for (const file of Object.keys(illustrations)) {
    const id = file.slice('/src/art/'.length, -'.svg'.length);
    if (!known.has(id)) console.warn(`[covers] ${file} matches no note or listed work`);
  }
  for (const id of art.keys()) {
    if (!known.has(id)) console.warn(`[covers] content/covers/${id}.svg matches no note in content/notes/ and no work in site.config.ts`);
  }
}
