# xuanyuchen.com

The source of [xuanyuchen.com](https://xuanyuchen.com): Xuanyu Chen's work and notes.

The Journal homepage features the SVD note and its interactive image, followed by selected work
and recent notes. Work lists projects. Notes can be browsed by date or by topic.
Astro generates the static pages served by GitHub Pages.

## Run it

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install        # once, and again whenever package.json changes
npm run dev        # the site at http://localhost:4321, updating as files are saved
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/, to check the build before it is published
```

## Where things live

```
site.config.ts         what the site shows: name, footer links, Work tiles, Notes topics
content/
  notes/               one Markdown file per note
    zh/                the Chinese version of a note, under the same file name
  work/                one Markdown file per piece of work
  covers/              one drawing per note for its cover, under the note's file name (.svg)
    work/              the drawing for a piece of work whose tile is 'symbol', under its slug
public/                served as is: images, icon, link-preview picture, robots.txt
src/
  content.config.ts    what a note and a work entry must contain
  lib/content.ts       reads content/ and answers questions about it (address, topic, dates)
  lib/covers.ts        reads content/covers/ and checks each drawing
  lib/markdown.mjs     touch-ups applied to every note as it is built
  lib/markdown.d.mts   their types, for the type check (npx tsc --noEmit); keep it in step
  layouts/Page.astro   the frame around every page: top bar, name, the page, footer
  components/          TopBar, Name, NoteView, NoteStory, NoteCover, SeriesList, WorkTiles, WorkSpreads, WorkPicture, Search, Forward
  pages/               one file per address (table below)
  styles/site.css      the base look
  styles/editorial.css the editorial look on top of it: colours, type, note rows, covers
  styles/journal.css   Journal palette, homepage, navigation and reading layout
  scripts/site.ts      search, diagrams, page transitions and note navigation
  scripts/reading.ts   image comparison and reading preferences
  art/                 full-colour Journal covers for notes and research projects
astro.config.ts        build settings
.github/workflows/     deploy.yml publishes the site
```

| Address | Built by |
|---|---|
| `/` | `src/pages/index.astro` (home: the name, the `featured` work, the 3 latest notes) |
| `/work/` | `src/pages/work.astro` (Work) |
| `/projects/<name>/` | `src/pages/projects/[slug].astro` (one piece of work) |
| `/posts/` | `src/pages/posts/index.astro` (Notes) |
| `/posts/<name>/` | `src/pages/posts/[slug].astro` (one note) |
| `/posts/<name>/zh/` | `src/pages/posts/[slug]/zh.astro` (its Chinese version, if it has one) |
| `/rss.xml`, `/search.json` | `src/pages/rss.xml.ts`, `src/pages/search.json.ts` |
| anything else | `src/pages/404.astro` |

Old addresses still answer and forward to the current one: the dated note addresses used before
October 2026 (`/posts/2026-03-21-<name>/`), `/projects/` (now `/work/`) and `/about/`.

## How it fits together

1. **Content in, pages out.** `src/content.config.ts` says what a note and a work entry must
   contain, and the build stops if a file breaks that. `src/lib/content.ts` loads them, and each
   page asks it for what it shows.
2. **One frame.** Every page is wrapped in `Page.astro`. The large name sits outside
   `<main id="views">`, so when the tab changes only the part under the name moves.
3. **Page changes are animated by the browser** (View Transitions, through Astro's
   `<ClientRouter />`). `src/scripts/site.ts` labels each navigation with what it means, and
   `src/styles/site.css` picks the animation for that label:

   | Label | When | What moves |
   |---|---|---|
   | `tab-fwd` / `tab-back` | Work ↔ Notes | the part under the name slides sideways |
   | `open` / `close` | a tile ↔ its page | the tile's picture grows into the page, and shrinks back |
   | none | every other page change | the next page fades up |

   Visitors who ask their system for reduced motion get none of it.
4. **Two choices are remembered in the browser** (`localStorage`): light or dark (`theme`) and
   how Notes is arranged (`notes-view`). A small inline script in `Page.astro` reads them before
   the page paints, so nothing flashes. With no saved theme, the visitor's system setting decides.
5. **Search** reads `/search.json`, a list of every title and description that is built with
   the site. Nothing typed into it leaves the browser.

## Add a note

1. Create `content/notes/<file-name>.md`. The file name becomes the address:
   `oil-markets-3-refining.md` is `/posts/oil-markets-3-refining/`.

   ```yaml
   ---
   title: 'Oil Markets (3): Refining'
   description: One sentence. Shown under the title (*italics* and ==highlight== work there), and as plain text in search and the feed.
   pubDate: 2026-11-02
   updatedDate: 2026-12-05   # optional: the last edit after publishing, shown as "Updated <date>"
   series:            # optional: the topic this note belongs to
     id: oil-markets  #   a topic id from site.config.ts
     order: 3         #   its place in that topic
   intro: An opening paragraph.   # optional: shown above the list of notes in its topic; *italics* and ==highlight== work
   draft: false       # true keeps it off the published site
   cover: false       # optional: no cover anywhere, its rows are text only
   ---
   ```

2. Pictures go in `public/images/<topic>/` and are written as
   `![What it shows](/images/<topic>/file.png)`. A line of italics directly under a picture
   becomes its caption. Clicking a picture shows it large with its caption (`dialog.zoom` in
   `src/scripts/site.ts`); right-click, drag and long-press are off on pictures. The site's own
   figures carry "xuanyuchen.com" in the bottom-right corner, stamped into the file (grey, about
   1.2% of the picture's width, with a thin strip added below when the corner holds content) by a
   stamp tool kept outside this repository. Stamp a new figure of your own before it goes up.
   Figures from other sources stay unstamped.
3. A new topic is one line in `topics` in `site.config.ts`; its `subject` is shown above each
   of its notes' titles and sets their cover colour, and `about` is a line shown under the topic in
   Contents. `sections` (optional) splits the topic in Contents into parts, each starting at a
   note's `order`; notes before the first section stay loose. A note whose topic is not listed
   there shows under "Other notes". In Contents each topic's list is folded away under one line
   (its count, latest date and +), opened by that line or the topic's heading. The open ones stay
   open for the visit (`5b` in `src/scripts/site.ts`, `.book-d` in `editorial.css`).

4. Beyond standard Markdown, a note may use what Obsidian writes (`src/lib/markdown.mjs`):

   | Written | Becomes |
   |---|---|
   | `$x^2$` and `$$ ... $$` | a formula (LaTeX, drawn at build time by MathJax); `$$ ... $$` on a line of its own is centred. One a little too wide for the column (up to a tenth) is set slightly smaller to fit, a wider one scrolls sideways. A price such as `$73` stays a price |
   | a new line inside a paragraph | a new line on the page, as in Obsidian |
   | a code block labelled with a language (`python`, `r`, ...) | code in the site's colours on the card colour, its label in the corner; a long line scrolls with no visible bar |
   | a code block labelled `mermaid` | a diagram, drawn in the browser (`src/scripts/site.ts`) in the site's colours |
   | a `mermaid` box whose label is the title of a folded callout (`> [!note]- Title`) in the same note | a button: clicking the box opens that callout as a card under it, and the boxes and arrows below move down to make room; several can be open at once (`linkDetails` in `src/scripts/site.ts`) |
   | `==text==` | highlighted text |
   | `*text*` | italics one step heavier than the text (weight 500), so a defined term stands out; bold stays stronger (700), and italics inside bold stay bold |
   | `> [!note] Title` | a callout card; `[!note]-` starts folded |
   | `> [!example]- Example 6: find …` | a folded example: the title in normal text, "Example 6" (or "Example 6 (Label)" from `Example 6 (Label): …`) as a small gold label above it, and + / − on the right |
   | `[[Note]]`, `[[Note\|shown text]]`, `[[Note#Heading]]` | a link to that note if it is published, plain text if not. `Note` is the site file name |

A note with `draft: true`, or a `pubDate` in the future, appears in `npm run dev` only.

### A cover

The homepage, Notes, and Work use full-colour SVG illustrations from
`src/art/<note filename>.svg` and `src/art/work/<project slug>.svg`. Use the same
base filename as the Markdown entry. The templates insert these files directly
into the page, so keep them static, self-contained, and free of scripts.
Use a 400 × 256 viewBox for notes and 640 × 284 for research.

Set `cover: false` on a note to keep its rows text-only. The interactive feature
on the homepage uses the photograph from the SVD note.

#### Fallback drawings

Without a Journal illustration, notes use the single-colour drawing from
`content/covers/<note filename>.svg` or the note number. The following rules
apply to that original library.

A drawing shows **one** thing from the note: its main formula, its main graph, or a symbol for
its main idea.

| Rule | Why |
|---|---|
| `viewBox="0 0 240 140"`, drawing centred in it | every cover places it in the same box, so covers line up |
| lines in `currentColor`, `fill="none"`, main lines 2.4 wide | they inherit the ink colour for the subject |
| labels: `<text>` (sans); `class="serif"` for serif; `class="gold"` for the line colour | the cover styles them; no fonts or colours in the file |
| dots: `<circle class="dot">`; axes: `class="ax"`; dashed: `class="dash"`; faint: `class="dim"` | the same look on every cover |
| graph axes: origin `(44, 122)`, x to 216, y up to 12 | graphs sit the same way on every cover |
| subscripts and superscripts: a `<tspan>` with `dy` and a smaller `font-size`, not ₀ ₁ ᵀ | the serif has no such glyphs and would fall back to another font |

A piece of work can show a drawing too: `tile: 'symbol'` in `site.config.ts`, and the drawing in
`content/covers/work/<slug>.svg`, drawn by the same rules. It sits on the paper of the steps tile,
lines in ink and `class="gold"` in gold, with no frame or label.

The build stops on a file that is not one `<svg>` with a viewBox, and warns about a file whose
name matches no note or listed work, or that uses a fixed colour. Scripts inside a file are removed.

### A Chinese version

A note can have a Chinese version: `content/notes/zh/<same file name>.md`, with its own `title`
(and optionally `description`, `intro`, `draft`). Its date and topic come from the note itself.
The note then shows an `EN | 中文` switch beside its date, and the Chinese text answers at
`/posts/<name>/zh/`. Notes, search and the feed list the note once, in English.

## Add a piece of work

1. Create `content/work/<name>.md`. Anything written under the front matter becomes the body
   of its page.

   ```yaml
   ---
   title: Name of the work
   description: One sentence. Shown on its page and in search.
   types: [research]                # the small label next to its name
   paper: https://...               # optional, shown as "Paper"
   github: https://github.com/...   # optional
   link: https://...                # optional
   article: <note file name>        # optional: that note as a card under "Results" on the page
   ---
   ```

2. Add it to `work` in `site.config.ts`, which also says how its tile is drawn (a line of type,
   or a row of labelled steps). `featured: true` also shows it under "Selected work" on the home
   page; `status`, `summary` and `numbers` are optional lines on the Work page. **Only entries listed there are published.** A file in
   `content/work/` that is not listed is left out of the build.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to GitHub Pages. It takes a minute or two. In the repository this needs
**Settings → Pages → Source: GitHub Actions**, and the custom domain is set on that same page
(`public/CNAME` only records it).

## Notes on the setup

- `npm install` also runs the `prepare` script in `package.json`. On a Mac it tells iCloud Drive
  to leave `node_modules/`, `dist/`, `.astro/` and `.git/` alone. The first three are
  regenerable and the fourth is backed up on GitHub; iCloud fills all of them with duplicate
  files otherwise. Anywhere else the script does nothing. `npm run prepare` runs it on its own.
- The fonts (Inter, JetBrains Mono, and Instrument Serif for the subject headings on Notes) are
  installed as packages and served from the site itself.
  The site sets no cookies and loads nothing from other servers.

## Rights

© Xuanyu Chen. All rights reserved. The code and the writing in this repository are published
to be read, not reused; no license is offered.
