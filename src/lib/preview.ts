// A note's preview for the By date list: its opening sentences and its first picture, both taken
// from the note itself (nothing is written for it).

const TEX: Record<string, string> = {
  times: '×', cdot: '·', Delta: 'Δ', delta: 'δ', pi: 'π', beta: 'β', alpha: 'α', sigma: 'σ', mu: 'μ',
  lambda: 'λ', uparrow: '↑', downarrow: '↓', Rightarrow: '⇒', rightarrow: '→', leq: '≤', geq: '≥', neq: '≠',
};

/** Markdown of one paragraph as plain text: links show their text, formatting and math signs go. */
function plain(md: string): string {
  return md
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1')
    .replace(/\[\[(?:[^\]#]*#)?([^\]]*)\]\]/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // inline math as Obsidian reads it: no space just inside the $ signs, no digit after the closing one
    .replace(/\$(?=\S)([^$\n]*?\S)\$(?!\d)/g, (_, tex: string) =>
      tex
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\([A-Za-z]+)/g, (__, name: string) => TEX[name] ?? '')
        .replace(/[{}_^\\]/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .replace(/\\\$/g, '$')
    .replace(/==([^=]+)==/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first paragraph of running text, cut to about two sentences. Empty if the note has none. */
export function opening(body = '', maxChars = 260): string {
  const lines = body.split('\n');
  let fence = false;
  let para: string[] = [];
  let afterPicture = false;
  for (const raw of lines) {
    const line = raw.trim();
    // a line of italics right under a picture is its caption
    const caption = afterPicture && /^\*[^*].*\*$/.test(line);
    afterPicture = line.startsWith('![');
    if (caption) continue;
    if (/^(```|~~~)/.test(line)) {
      fence = !fence;
      continue;
    }
    if (line.startsWith('$$')) {
      const oneLine = line.length > 4 && line.endsWith('$$');
      if (!oneLine) fence = !fence;
      if (para.length) break;
      continue;
    }
    if (fence) continue;
    if (!line) {
      if (para.length) break;
      continue;
    }
    // headings, pictures, callouts, quotes, tables, lists and html are not running text
    if (/^(#|!\[|>|\||[-*+] |\d+\. |<)/.test(line)) {
      if (para.length) break;
      continue;
    }
    para.push(line);
  }
  const text = plain(para.join(' '));
  if (!text) return '';
  // a sentence ends at . ! or ? followed by a space and a capital, so "U.S.," does not end one
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/);
  let out = '';
  let count = 0;
  for (const s of sentences) {
    if (count === 2 || (out && out.length + s.length > maxChars)) break;
    out += (out ? ' ' : '') + s;
    count++;
  }
  out = out.trim() || text;
  return out.length > maxChars + 40 ? out.slice(0, maxChars).replace(/\s+\S*$/, '') + '…' : out;
}

/** The first picture in a note, as it is written there. */
export function firstPicture(body = ''): { src: string; alt: string } | undefined {
  const m = body.match(/!\[([^\]]*)\]\((\/images\/[^)\s]+)\)/);
  return m ? { src: m[2], alt: m[1] } : undefined;
}
