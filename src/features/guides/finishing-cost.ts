/**
 * Copy for the "finishing cost per m² in Egypt" guide. Prices are NOT written here:
 * the page renders them from features/estimator/pricing.ts so the guide never drifts
 * from the estimator. Placeholders in braces ({total}, {min}, {max}) are filled at render.
 */
import type { Locale } from "@/i18n/routing";

export type GuideSection = { heading: string; paragraphs: string[]; table?: "tiers" | "units" | "addons" | "milestones" };

export type Guide = {
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  cta: string;
  updated: string;
};

export const guideSlug = "finishing-cost-egypt";
export const guidePublished = "2026-12-08";
export const guideUpdated = "2026-12-22";

export const finishingCostGuide: Record<Locale, Guide> = {
  en: {
    title: "Finishing cost per m² in Egypt: 2027 guide",
    description:
      "Indicative 2027 finishing prices per square metre in Egypt for apartments, villas, offices and shops, with add-ons, a worked example and payment stages.",
    intro:
      "Budgeting before you start is the surest way to finish a home without surprises. This guide sets out the indicative 2027 rates per square metre used in Eng. Hassan Lasheen's cost estimator, how the unit type and add-ons change them, and how a typical budget is split and paid.",
    sections: [
      {
        heading: "Indicative finishing rates per m² (2027)",
        paragraphs: [
          "Packages differ in the grade of materials and the level of detail. Each one is a range, and these base rates apply to apartments:",
        ],
        table: "tiers",
      },
      {
        heading: "How the unit type changes the rate",
        paragraphs: [
          "Villas, offices and shops need more services and heavier detailing than an apartment of the same area, so the base rate is multiplied by a factor for each unit type:",
        ],
        table: "units",
      },
      {
        heading: "Optional add-ons",
        paragraphs: ["Add-ons can be combined with any package. Most are priced per square metre; the entrance door is a fixed price:"],
        table: "addons",
      },
      {
        heading: "Worked example: a 160 m² apartment",
        paragraphs: [
          "A 160 m² apartment on the Essential package with gypsum board ceilings and an armoured entrance door comes to roughly {total} EGP: the package range plus the ceiling add-on, multiplied by the area, plus the fixed price of the door.",
          "Execution for an apartment of this size on this package takes about {min} to {max} weeks.",
        ],
      },
      {
        heading: "How the budget is split and paid",
        paragraphs: [
          "Materials make up about 60% of a typical job, labour about 25% and engineering supervision about 15%. Payment follows the progress on site in four stages:",
        ],
        table: "milestones",
      },
    ],
    faq: [
      {
        q: "What changes the final finishing price?",
        a: "The area, the package (material grade), the unit type, the add-ons you choose, the state of the unit (bare shell or renovation) and site access.",
      },
      {
        q: "Are these prices final?",
        a: "No. They are indicative. The final price is set after a site visit and a written quotation.",
      },
      {
        q: "How long does finishing a 160 m² apartment take?",
        a: "On the Essential package, about {min} to {max} weeks from the start of site work to handover.",
      },
    ],
    cta: "Calculate your own estimate",
    updated: "Updated",
  },
  ar: {
    title: "تكلفة تشطيب المتر في مصر: دليل أسعار 2027",
    description:
      "أسعار تشطيب استرشادية لعام 2027 للمتر المربع في مصر للشقق والفلل والمكاتب والمحلات، مع الإضافات ومثال محسوب ومراحل الدفع.",
    intro:
      "حساب الميزانية قبل البدء هو أضمن طريقة لتشطيب بيتك بدون مفاجآت. يوضح هذا الدليل أسعار المتر الاسترشادية لعام 2027 المستخدمة في حاسبة م. حسن لاشين، وكيف يغيّرها نوع الوحدة والإضافات، وكيف تتوزع الميزانية وتُدفع.",
    sections: [
      {
        heading: "أسعار التشطيب الاسترشادية للمتر (2027)",
        paragraphs: ["تختلف الباقات في درجة الخامات ومستوى التفاصيل. كل باقة لها نطاق سعر، وهذه الأسعار الأساسية للشقق السكنية:"],
        table: "tiers",
      },
      {
        heading: "كيف يغيّر نوع الوحدة السعر",
        paragraphs: [
          "الفيلا والمكتب والمحل تحتاج تجهيزات وتفاصيل أكثر من شقة بنفس المساحة، لذلك يُضرب السعر الأساسي في معامل لكل نوع وحدة:",
        ],
        table: "units",
      },
      {
        heading: "الإضافات الاختيارية",
        paragraphs: ["يمكن إضافتها لأي باقة. أغلبها بسعر للمتر، أما باب المدخل فسعره ثابت:"],
        table: "addons",
      },
      {
        heading: "مثال محسوب: شقة 160 م²",
        paragraphs: [
          "شقة مساحتها 160 م² على الباقة الأساسية مع أسقف جبس بورد وباب مدخل مصفح تتكلف تقريباً {total} جنيه: نطاق سعر الباقة مع إضافة الأسقف مضروباً في المساحة، ثم السعر الثابت للباب.",
          "مدة التنفيذ لشقة بهذه المساحة على الباقة الأساسية حوالي {min} إلى {max} أسبوعاً.",
        ],
      },
      {
        heading: "توزيع الميزانية ومراحل الدفع",
        paragraphs: [
          "تمثل الخامات حوالي 60% من تكلفة المشروع، والعمالة حوالي 25%، والإشراف الهندسي حوالي 15%. ويتم الدفع على أربع مراحل حسب التقدم في الموقع:",
        ],
        table: "milestones",
      },
    ],
    faq: [
      {
        q: "ما الذي يغيّر السعر النهائي للتشطيب؟",
        a: "المساحة، والباقة (درجة الخامات)، ونوع الوحدة، والإضافات المختارة، وحالة الوحدة (طوب أحمر أو تجديد)، وسهولة الوصول للموقع.",
      },
      {
        q: "هل هذه الأسعار نهائية؟",
        a: "لا، هي أسعار استرشادية. السعر النهائي يتحدد بعد معاينة الموقع وعرض سعر مكتوب.",
      },
      {
        q: "كم تستغرق مدة تشطيب شقة 160 م²؟",
        a: "على الباقة الأساسية حوالي {min} إلى {max} أسبوعاً من بدء العمل في الموقع حتى التسليم.",
      },
    ],
    cta: "احسب تكلفة مشروعك",
    updated: "آخر تحديث",
  },
};
