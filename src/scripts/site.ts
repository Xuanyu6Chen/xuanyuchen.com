// Everything the site does after it loads: which animation a page change gets, things rising in
// as you scroll, the bar at the top, the Notes switch and its topic folds, the light/dark button, search,
// drawing a note's diagrams, and fitting formulas that are only a little too wide.
// Pages are swapped in place (see <ClientRouter /> in Page.astro), so this file runs once and
// listens on the document instead of on elements that get replaced.
import { navigate } from 'astro:transitions/client';

const root = document.documentElement;
const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Page changes.
   Astro runs every navigation as a view transition and writes its "direction" on <html>.
   Here the direction is set to what the navigation means, and site.css picks the animation:
     tab-fwd / tab-back  between Home, Work and Notes: the page slides sideways
     open / close        a tile (on Home or Work) grows into its page, and shrinks back     */
const tabs = ['home', 'work', 'notes'];
const tabOf = (path: string) =>
  path === '/' ? 'home' : /^\/work\/?$/.test(path) ? 'work' : /^\/posts\/?$/.test(path) ? 'notes' : '';
const hasTiles = (path: string) => tabOf(path) === 'home' || tabOf(path) === 'work';
const workOf = (path: string) => path.match(/^\/projects\/([^/]+)\/?$/)?.[1] ?? '';
const markTile = (doc: Document, slug: string) =>
  doc.querySelector(`.tile[data-slug="${CSS.escape(slug)}"]`)?.setAttribute('data-vt', '');

let closing = '';

document.addEventListener('astro:before-preparation', (event) => {
  const from = event.from.pathname;
  const to = event.to.pathname;
  closing = '';
  if (tabOf(from) && tabOf(to) && tabOf(from) !== tabOf(to)) {
    event.direction = tabs.indexOf(tabOf(to)) > tabs.indexOf(tabOf(from)) ? 'tab-fwd' : 'tab-back';
  } else if (hasTiles(from) && workOf(to)) {
    event.direction = 'open';
    markTile(document, workOf(to)); // the tile that was clicked becomes the picture of the next page
  } else if (workOf(from) && hasTiles(to)) {
    event.direction = 'close';
    closing = workOf(from);
  }
});

document.addEventListener('astro:before-swap', (event) => {
  if (!closing) return;
  // The page shrinks back into its tile, so that tile (and its neighbours) must already be visible.
  markTile(event.newDocument, closing);
  event.newDocument.querySelectorAll('[data-rv]').forEach((el) => el.classList.add('in'));
  event.viewTransition.finished.finally(() =>
    document.querySelectorAll('[data-vt]').forEach((el) => el.removeAttribute('data-vt'))
  );
});

/* 2. Things rise in as they enter the screen */
let observer: IntersectionObserver | undefined;

function reveal() {
  observer?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('[data-rv]:not(.in)');
  if (lessMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      // the ones that come onto the screen together rise one after another, top first;
      // the delay counts only within that group and stops at 3 steps, so a row far down
      // a long list never waits for the rows above it
      const arriving = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      arriving.forEach((entry, i) => {
        const el = entry.target as HTMLElement;
        observer?.unobserve(el);
        const order = Math.min(i, 3);
        el.classList.add('in');
        el.animate(
          [
            { opacity: 0, transform: 'translateY(26px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 900, delay: order * 90, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' }
        );
      });
    },
    // rises as soon as its top is a little way onto the screen, however tall it is
    // (a share of its height left long pages blank until scrolled well into them)
    { threshold: 0, rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach((el) => observer?.observe(el));
}

// a fast scroll can carry a row past the screen between two checks, and the observer
// never sees it: anything already gone past the top of the screen is shown at once
// (rows still on the screen are left to the observer, so they keep their rise)
function catchUp() {
  document.querySelectorAll<HTMLElement>('[data-rv]:not(.in)').forEach((el) => {
    const box = el.getBoundingClientRect();
    if (box.height && box.bottom < 0) {
      observer?.unobserve(el);
      el.classList.add('in');
    }
  });
}

/* 3. While scrolling: the thin bar at the top fills, and on a note the "On this page" list
      marks the section being read */
let sections: { link: HTMLAnchorElement; heading: HTMLElement }[] = [];

function findSections() {
  sections = [...document.querySelectorAll<HTMLAnchorElement>('.toc a')].flatMap((link) => {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return heading ? [{ link, heading }] : [];
  });
}

function onScroll() {
  const bar = document.querySelector<HTMLElement>('.progress');
  const max = root.scrollHeight - window.innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

  // the section being read is the last heading that has passed the top bar
  // (at the very bottom of the page it is the last section, which may be too short to get there)
  const atBottom = max > 0 && window.scrollY >= max - 2;
  const current = atBottom
    ? sections.at(-1)
    : sections.filter(({ heading }) => heading.getBoundingClientRect().top <= 120).pop();
  const before = sections.find(({ link }) => link.classList.contains('on'));
  for (const section of sections) section.link.classList.toggle('on', section === current);
  if (current && current !== before) keepInView(current.link);
  if (!current && before) before.link.closest('.side')?.scrollTo(0, 0); // back above the first heading

  catchUp();
}
// a long "On this page" scrolls inside its column: keep the marked section in sight there
function keepInView(link: HTMLElement) {
  const box = link.closest<HTMLElement>('.side');
  if (!box || box.scrollHeight <= box.clientHeight) return;
  const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top;
  if (top < 40 || top > box.clientHeight - 60) box.scrollTop += top - box.clientHeight / 2;
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

/* 5. Notes: By date or Contents. <html data-nv> says which; the stylesheet shows that one. */
const arrangements = ['date', 'contents'];

const showArrangement = () =>
  document
    .querySelectorAll<HTMLElement>('.seg-b')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nv === (root.dataset.nv ?? 'date'))));

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLElement>('.seg-b');
  if (!button) return;
  const view = arrangements.includes(button.dataset.nv ?? '') ? button.dataset.nv! : 'date';
  const from = root.dataset.nv ?? 'date';
  if (from === view) return;

  const apply = () => {
    root.dataset.nv = view;
    showArrangement();
    try {
      localStorage.setItem('notes-view', view);
    } catch {
      /* storage can be blocked; the choice then lasts for this page only */
    }
    reveal();
  };
  if (!document.startViewTransition || lessMotion()) return apply();

  // slide the notes sideways, the same move as switching between Work and Notes
  root.dataset.nvAnim = arrangements.indexOf(view) > arrangements.indexOf(from) ? 'fwd' : 'back';
  const transition = document.startViewTransition(apply);
  transition.ready.catch(() => {}); // an interrupted animation is fine: the change still applies
  transition.finished.finally(() => delete root.dataset.nvAnim);
});

/* 5b. Notes, Contents: each topic's list is a fold (<details class="book-d">), closed at first. Its heading
   opens it too, and the open ones are kept for the visit (back from a note finds them still open). */
const OPEN = 'notes-open';
const openBooks = (): string[] => {
  try {
    return JSON.parse(sessionStorage.getItem(OPEN) ?? '[]');
  } catch {
    return [];
  }
};
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const head = event.target.closest('.contents .book-h');
  const fold = head?.parentElement?.querySelector<HTMLDetailsElement>(':scope > .book-d');
  if (fold) fold.open = !fold.open;
});
document.addEventListener(
  'toggle',
  (event) => {
    const fold = event.target;
    if (!(fold instanceof HTMLDetailsElement) || !fold.matches('.contents .book-d')) return;
    const id = fold.closest<HTMLElement>('[data-book]')?.dataset.book;
    if (!id) return;
    const open = new Set(openBooks());
    if (fold.open) open.add(id);
    else open.delete(id);
    try {
      sessionStorage.setItem(OPEN, JSON.stringify([...open]));
    } catch {
      /* storage can be blocked; the folds then close on the next visit */
    }
  },
  true, // toggle does not bubble
);
const restoreBooks = () => {
  const open = new Set(openBooks());
  document.querySelectorAll<HTMLElement>('.contents [data-book]').forEach((book) => {
    const fold = book.querySelector<HTMLDetailsElement>(':scope > .book-d');
    if (fold && open.has(book.dataset.book!)) fold.open = true;
  });
};

/* 6. Light / dark. The choice is saved; Page.astro reads it back before each page paints. */
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('[data-toggle-theme]')) return;
  const dark = root.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    /* storage can be blocked; the choice then lasts for this page only */
  }
  drawDiagrams();
});

/* 7. Search. Opens from the magnifier or with Cmd/Ctrl + K. The list of everything on the site
      is fetched once, the first time search opens (src/pages/search.json.ts builds it). */
interface Entry {
  title: string;
  text: string;
  url: string;
  kind: string;
}

let everything: Promise<Entry[]> | undefined;
const loadEverything = () =>
  (everything ??= fetch('/search.json')
    .then((response) => response.json() as Promise<Entry[]>)
    .catch(() => {
      everything = undefined; // try again next time
      return [];
    }));

const searchBox = () => document.querySelector<HTMLDialogElement>('dialog.search');
const results = (box: HTMLDialogElement) => [...box.querySelectorAll<HTMLAnchorElement>('.search-list a')];

async function showResults(box: HTMLDialogElement, typed: string) {
  const input = box.querySelector('input');
  const list = box.querySelector('.search-list');
  const nothing = box.querySelector<HTMLElement>('.search-empty');
  if (!input || !list || !nothing) return;

  const all = await loadEverything();
  if (input.value !== typed) return; // more was typed while the list was loading

  // every word typed has to appear somewhere; a match in the title ranks first
  const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
  const inTitle = (entry: Entry) => words.filter((word) => entry.title.toLowerCase().includes(word)).length;
  const found = all
    .filter((entry) => {
      const text = `${entry.title} ${entry.text} ${entry.kind}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => inTitle(b) - inTitle(a))
    .slice(0, 8);

  list.replaceChildren(
    ...found.map((entry, i) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('b');
      const kind = document.createElement('span');
      const text = document.createElement('small');
      link.href = entry.url;
      link.classList.toggle('on', i === 0);
      title.textContent = entry.title;
      kind.className = 'type';
      kind.textContent = entry.kind;
      text.textContent = entry.text;
      link.append(title, kind, text);
      item.append(link);
      return item;
    })
  );
  nothing.hidden = found.length > 0;
}

function openSearch() {
  const box = searchBox();
  const input = box?.querySelector('input');
  if (!box || !input || box.open) return;
  input.value = '';
  box.showModal();
  showResults(box, '');
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const box = searchBox();
  if (event.target.closest('[data-open-search]')) openSearch();
  // a click on the dimmed area around the box, or on a result, closes it
  else if (box?.open && (event.target === box || event.target.closest('.search-list a'))) box.close();
});

document.addEventListener('input', (event) => {
  const box = searchBox();
  if (box && event.target instanceof HTMLInputElement && box.contains(event.target)) {
    showResults(box, event.target.value);
  }
});

document.addEventListener('keydown', (event) => {
  const box = searchBox();
  if (!box) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (box.open) box.close();
    else openSearch();
    return;
  }
  if (!box.open) return;

  // arrow keys move the highlight; Enter in the box opens the highlighted result
  const links = results(box);
  const at = links.findIndex((link) => link.classList.contains('on'));
  if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && links.length > 0) {
    event.preventDefault();
    const next = (at + (event.key === 'ArrowDown' ? 1 : links.length - 1)) % links.length;
    links[at]?.classList.remove('on');
    links[next].classList.add('on');
    links[next].scrollIntoView({ block: 'nearest' });
  } else if (event.key === 'Enter' && event.target instanceof HTMLInputElement && links[at]) {
    event.preventDefault();
    box.close();
    navigate(links[at].pathname);
  }
});

/* 8. Diagrams. A ```mermaid block in a note arrives as text and is drawn here, in the site's
      own black and white. The drawing library is fetched only on a page that has a diagram,
      and the diagrams are drawn again when light / dark changes. */
let drawn = 0; // every drawing gets its own id, so a redraw never collides with the one it replaces

async function drawDiagrams() {
  const blocks = [...document.querySelectorAll<HTMLElement>('pre.mermaid, .diagram')];
  if (!blocks.length) return;
  const { default: mermaid } = await import('mermaid');
  const colour = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    flowchart: { wrappingWidth: 260 }, // a box keeps a label of a few words on one line
    themeVariables: {
      darkMode: root.classList.contains('dark'),
      fontFamily: colour('--sans'),
      fontSize: '15px',
      background: colour('--bg'),
      primaryColor: colour('--card'),
      primaryTextColor: colour('--fg'),
      primaryBorderColor: colour('--dot'),
      secondaryColor: colour('--card'),
      tertiaryColor: colour('--bg'),
      lineColor: colour('--muted'),
      textColor: colour('--fg'),
    },
  });
  for (const block of blocks) {
    const source = block.dataset.source ?? block.textContent ?? '';
    try {
      const { svg } = await mermaid.render(`diagram-${++drawn}`, source);
      const figure = document.createElement('div');
      figure.className = 'diagram';
      figure.dataset.source = source;
      figure.innerHTML = svg;
      block.replaceWith(figure);
      linkDetails(figure);
    } catch {
      block.classList.add('failed'); // a diagram that cannot be drawn stays readable as text
    }
  }
}

/* 9. A diagram as a map. A box whose label is the title of a folded callout in the same note
      becomes a button: clicking it opens that callout as a card under the box, and the diagram
      makes room for it: every box and arrow below moves down by the card's height, and the
      arrows that cross the gap stretch. Any number of cards can be open at once. Clicking the
      box again (or the card's title) closes it. Without scripts the callouts stay in the page
      below the diagram, folded. */
const GAP = 10; // space between a box and its card, and between the card and what follows
let refit = () => {}; // lays the open cards out again (the window changed width)

function linkDetails(figure: HTMLElement) {
  const prose = figure.closest<HTMLElement>('.prose');
  const svg = figure.querySelector<SVGSVGElement>('svg');
  if (!prose || !svg) return;
  const details = new Map<string, HTMLDetailsElement>();
  for (const detail of prose.querySelectorAll<HTMLDetailsElement>('details.callout')) {
    const title = detail.querySelector('summary')?.textContent?.trim().toLowerCase();
    if (title) details.set(title, detail);
  }
  // The diagram as it was drawn: where every box sits and the points of every arrow
  const view = svg.getAttribute('viewBox') ?? '';
  const [x, y, width, height] = view.split(/[\s,]+/).map(Number);
  const moved = [...svg.querySelectorAll<SVGGElement>('g.node, g.edgeLabel, g.cluster')];
  const arrows = [...svg.querySelectorAll<SVGPathElement>('.edgePaths path, path.flowchart-link')];
  const places = moved.map((part) => part.getAttribute('transform') ?? '');
  const lines = arrows.map((arrow) => arrow.getAttribute('d') ?? '');
  const linked: { node: SVGGElement; detail: HTMLDetailsElement }[] = [];

  // Draws the diagram for the cards that are open now
  const layout = () => {
    moved.forEach((part, i) => part.setAttribute('transform', places[i]));
    arrows.forEach((arrow, i) => arrow.setAttribute('d', lines[i]));
    svg.setAttribute('viewBox', view);
    const frame = svg.getBoundingClientRect();
    const top = prose.getBoundingClientRect().top;
    const scale = frame.width / width; // screen pixels per diagram unit
    // each open card: the line it opens under (the bottom of its box) and the room it needs
    const open = linked
      .filter(({ detail }) => detail.classList.contains('shown'))
      .map(({ node, detail }) => {
        const box = node.getBoundingClientRect();
        return { detail, edge: box.bottom, left: box.left, room: detail.offsetHeight + 2 * GAP };
      })
      .sort((a, b) => a.edge - b.edge || a.left - b.left);
    for (const { node, detail } of linked) {
      node.classList.toggle('current', detail.classList.contains('shown'));
    }
    const roomAbove = (line: number) =>
      open.reduce((sum, card) => (card.edge < line ? sum + card.room : sum), 0);
    const shifts = moved.map((part) => {
      const box = part.getBoundingClientRect();
      return roomAbove(box.top + box.height / 2);
    });
    moved.forEach((part, i) => {
      if (shifts[i]) part.setAttribute('transform', `translate(0,${shifts[i] / scale}) ${places[i]}`);
    });
    // an arrow is a list of x,y points: each point moves down with the boxes at its height
    arrows.forEach((arrow, i) => {
      const stretched = lines[i].replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (point, px, py) => {
        const shift = roomAbove(frame.top + (Number(py) - y) * scale - 0.5);
        return shift ? `${px},${Number(py) + shift / scale}` : point;
      });
      arrow.setAttribute('d', stretched);
    });
    // cards go in order down the page; two boxes on one row stack their cards
    let used = 0;
    for (const card of open) {
      card.detail.style.top = `${card.edge - top + used + GAP}px`;
      used += card.room;
    }
    svg.setAttribute('viewBox', `${x} ${y} ${width} ${height + used / scale}`);
  };

  for (const node of svg.querySelectorAll<SVGGElement>('g.node')) {
    const detail = details.get(node.textContent?.trim().toLowerCase() ?? '');
    if (!detail) continue;
    linked.push({ node, detail });
    const toggle = () => {
      detail.open = detail.classList.toggle('shown');
      layout();
    };
    node.classList.add('has-detail');
    node.setAttribute('role', 'button');
    node.setAttribute('tabindex', '0');
    node.addEventListener('click', toggle);
    node.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
    detail.classList.add('map-detail');
    // closing a card by its own title closes its gap too
    detail.ontoggle = () => {
      if (detail.open || !detail.classList.contains('shown')) return;
      detail.classList.remove('shown');
      layout();
    };
  }
  refit = layout;
  layout(); // a redraw (light / dark) starts from a fresh drawing: open cards go back in
}

window.addEventListener('resize', () => refit());

/* Link previews: on a note, hovering a link to another note shows a card with its title and
   description. The cards come from the page (NoteView). */
let peek: HTMLElement | undefined;
function linkPreviews() {
  const holder = document.querySelector('.peek-data');
  if (!holder) return;
  const cards: Record<string, { title: string; topic: string; text: string }> = JSON.parse(holder.textContent || '{}');
  peek ??= Object.assign(document.createElement('div'), { className: 'peek', role: 'tooltip' });
  if (!peek.isConnected) document.body.append(peek);
  document.querySelectorAll<HTMLAnchorElement>('.prose a[href^="/posts/"]').forEach((a) => {
    const url = a.pathname.endsWith('/') ? a.pathname : a.pathname + '/';
    const card = cards[url];
    if (!card) return;
    a.addEventListener('mouseenter', () => {
      peek!.replaceChildren();
      const small = document.createElement('small');
      small.textContent = card.topic;
      const b = document.createElement('b');
      b.textContent = card.title;
      peek!.append(small, b, card.text);
      const r = a.getBoundingClientRect();
      peek!.style.left = `${Math.min(r.left + scrollX, scrollX + innerWidth - 336)}px`;
      peek!.style.top = `${r.bottom + scrollY + 10}px`;
      peek!.classList.add('on');
    });
    a.addEventListener('mouseleave', () => {
      peek!.classList.remove('on');
    });
  });
}
document.addEventListener('astro:before-swap', () => peek?.classList.remove('on'));

/* Note pages, wide screens: the series list in the left column scrolls to the current note */
function showCurrentInSeries() {
  const column = document.querySelector<HTMLElement>('.series-side');
  const current = column?.querySelector<HTMLElement>('[aria-current]');
  if (!column || !current || column.scrollHeight <= column.clientHeight) return;
  column.scrollTop = current.offsetTop - column.clientHeight / 2; // offsetTop is measured inside the column
}
// a column that was hidden (narrow window) and then shown has not been scrolled yet
window.addEventListener('resize', () => {
  if (document.querySelector('.series-side')?.scrollTop === 0) showCurrentInSeries();
});

// ---------- A picture in a note or work page: click to see it large; a click or Esc closes ----------
// Saving is made awkward, not impossible: no download button, and right-click, drag and
// long-press are off on these pictures. The address on each figure is the real protection.
const zoomable = (el: EventTarget | null) =>
  el instanceof HTMLImageElement && el.closest('.prose') && !el.closest('a') ? el : null;
const inZoom = (el: EventTarget | null) => el instanceof Element && !!el.closest('dialog.zoom');

function zoomBox() {
  let box = document.querySelector<HTMLDialogElement>('dialog.zoom');
  if (!box) {
    box = document.createElement('dialog');
    box.className = 'zoom';
    box.setAttribute('aria-label', 'Picture, enlarged');
    box.innerHTML = '<button class="zoom-x" aria-label="Close">&times;</button><img alt="" draggable="false"><p></p>';
    box.addEventListener('click', () => box!.close());
    box.addEventListener('close', () => root.classList.remove('zoomed'));
    document.body.append(box);
  }
  return box;
}

document.addEventListener('click', (event) => {
  const img = zoomable(event.target);
  if (!img) return;
  const box = zoomBox();
  const big = box.querySelector('img')!;
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  box.classList.toggle('tall', img.naturalHeight > img.naturalWidth * 1.3);
  let next = img.nextElementSibling;
  while (next?.tagName === 'BR') next = next.nextElementSibling;
  box.querySelector('p')!.textContent = next?.tagName === 'EM' ? next.textContent : '';
  root.classList.add('zoomed');
  box.showModal();
  box.scrollTop = 0;
});
document.addEventListener('contextmenu', (event) => {
  if (zoomable(event.target) || inZoom(event.target)) event.preventDefault();
});
document.addEventListener('dragstart', (event) => {
  if (zoomable(event.target) || inZoom(event.target)) event.preventDefault();
});
document.addEventListener('astro:before-swap', () => root.classList.remove('zoomed'));

/* 11. Formulas. One only a little wider than the column (up to a tenth) is set a little smaller, so it
   fits with no scrollbar. A wider one keeps scrolling sideways (site.css). Measured again when a
   folded example opens and when the window changes width. */
const FIT = 1.1;
function fitFormulas(scope: ParentNode = document) {
  for (const m of scope.querySelectorAll<HTMLElement>('.prose mjx-container[display="true"]')) {
    m.style.fontSize = '';
    const room = m.clientWidth;
    if (!room) continue; // inside a closed fold: measured when it opens
    const need = m.scrollWidth;
    if (need > room && need <= room * FIT) m.style.fontSize = `${Math.floor((room / need) * 1000) / 10}%`;
  }
}
document.addEventListener('toggle', (event) => {
  const fold = event.target;
  if (fold instanceof HTMLDetailsElement && fold.open) fitFormulas(fold);
}, true);
let fitting = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(fitting);
  fitting = requestAnimationFrame(() => fitFormulas());
});

// Runs on the first load and after every page change
document.addEventListener('astro:page-load', () => {
  fitFormulas();
  drawDiagrams();
  reveal();
  findSections();
  onScroll();
  showArrangement();
  restoreBooks();
  linkPreviews();
  showCurrentInSeries();
});
