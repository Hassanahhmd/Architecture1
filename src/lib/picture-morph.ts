/** Grows one picture into another while the page changes, with the browser's own view transition.
 *  For changes React's <ViewTransition> cannot pair, such as a card and the window it opens.
 *  Browsers without support, and visitors who asked for less motion, get the change at once. */
const NAME = "picture-morph";
/** The window's code can still be on its way; after this the page changes without the growth. */
const WAIT_MS = 160;
const STEP_MS = 16;

type Find = () => HTMLElement | null | undefined;

const onScreen = (node: HTMLElement) => {
  const box = node.getBoundingClientRect();
  return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
};

function mark(node: HTMLElement, name: string) {
  node.style.setProperty("view-transition-name", name);
  node.style.setProperty("view-transition-class", name ? "picture" : "");
}

async function waitFor(find: Find) {
  for (let waited = 0; waited < WAIT_MS; waited += STEP_MS) {
    const node = find();
    if (node) return node;
    await new Promise((resolve) => setTimeout(resolve, STEP_MS));
  }
  return null;
}

export function morphPicture(from: HTMLElement | null | undefined, change: () => void, find: Find) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!from || still || typeof document.startViewTransition !== "function" || !onScreen(from)) {
    change();
    return;
  }
  let to: HTMLElement | null = null;
  mark(from, NAME);
  const transition = document.startViewTransition(async () => {
    mark(from, "");
    change();
    to = await waitFor(find);
    if (to && onScreen(to)) mark(to, NAME);
  });
  const clear = () => {
    mark(from, "");
    if (to) mark(to, "");
  };
  transition.ready.catch(() => {}); // skipped by a newer one: the page has changed all the same
  transition.finished.then(clear, clear);
}
