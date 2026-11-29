// Which notes link to which, read from the [[links]] in each note. Only links between the notes
// given are kept, so a link to a draft or to a note not on the site never shows.
import { wikiTargets } from './markdown.mjs';
import type { Note } from './content';

export interface LinkGraph {
  out: Map<string, string[]>; // note id -> the notes it links to
  back: Map<string, string[]>; // note id -> the notes that link to it
}

export function linkGraph(notes: Note[]): LinkGraph {
  const ids = new Map(notes.map((n) => [n.id.toLowerCase(), n.id]));
  const out = new Map<string, string[]>();
  const back = new Map<string, string[]>(notes.map((n) => [n.id, []]));
  for (const note of notes) {
    const targets = [
      ...new Set(
        wikiTargets(note.body ?? '')
          .map((name: string) => ids.get(name.toLowerCase()))
          .filter((id: string | undefined): id is string => !!id && id !== note.id),
      ),
    ];
    out.set(note.id, targets);
    for (const t of targets) back.get(t)!.push(note.id);
  }
  return { out, back };
}

/** "Money and Banking (12): The International Financial System" -> "The International Financial System" */
export const shortTitle = (title: string) => title.replace(/^.*?\(\d+\):\s*/, '');
