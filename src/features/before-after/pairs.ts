/** Before / after photo pairs for the home-page comparison slider. Both photos of a pair share one framing and size.
 *  Paths are under public/. An empty list hides the section. */
export type BeforeAfterPair = {
  id: string;
  before: string;
  after: string;
  width: number;
  height: number;
  label: { ar: string; en: string };
};

export const beforeAfterPairs: readonly BeforeAfterPair[] = [];
