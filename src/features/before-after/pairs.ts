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

export const beforeAfterPairs: readonly BeforeAfterPair[] = [
  {
    id: "luxe-villa",
    before: "/images/before-after/luxe-villa-before.webp",
    after: "/images/projects/luxe-villa.webp",
    width: 808,
    height: 632,
    label: { ar: "ريسبشن فيلا لوكس", en: "Luxe villa reception" },
  },
  {
    id: "master-bedroom-marble",
    before: "/images/before-after/master-bedroom-marble-before.webp",
    after: "/images/projects/master-bedroom-marble.webp",
    width: 1024,
    height: 638,
    label: { ar: "جناح النوم الرئيسي الفاخر", en: "Luxury master suite" },
  },
  {
    id: "majles-luxury",
    before: "/images/before-after/majles-luxury-before.webp",
    after: "/images/projects/majles-luxury.webp",
    width: 808,
    height: 632,
    label: { ar: "مجلس عربي مودرن", en: "Contemporary majlis" },
  },
  {
    id: "kitchen-design",
    before: "/images/before-after/kitchen-design-before.webp",
    after: "/images/projects/kitchen-design.webp",
    width: 808,
    height: 632,
    label: { ar: "مطبخ عصري مدمج", en: "Contemporary fitted kitchen" },
  },
];
