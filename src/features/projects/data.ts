// Generated from the original site data (assets/projects-data.json in Architecture1).
// Do not drop projects or galleries: docs/PARITY.md requires them. Titles and `status` match hassanlasheen.net.

export type ProjectCategory = "architectural" | "interior" | "retail" | "industrial";

/** built: executed on site. proposed: a design that was not executed by us. design_supervision: design plus site supervision. */
export type ProjectStatus = "built" | "proposed" | "design_supervision";

export type Localized = { ar: string; en: string };

/** Two pictures of one spot from the same viewpoint, both with the same proportions. */
export type BeforeAfterPair = { before: string; after: string; width: number; height: number; place: Localized };

/** A spot on a picture, in percent of its width and height. */
export type PictureNote = { x: number; y: number; text: Localized };

/** The same view by day and at night, both with the same proportions. */
export type FacadeLighting = { day: string; night: string; width: number; height: number };

export type Project = {
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  title: Localized;
  description: Localized;
  client: string;
  tools: string[];
  cover: string;
  gallery: string[];
  /** Same spot before and after the fit-out, for projects that were photographed at both stages. */
  pairs?: BeforeAfterPair[];
  /** Dots that name what is in a picture, by the picture's address. Only what the brief says or the picture shows. */
  notes?: Record<string, PictureNote[]>;
  /** One facade before and after its lights come on. */
  lighting?: FacadeLighting;
};

export const projects: Project[] = [
  {
    "slug": "retail-mivida",
    "category": "retail",
    "status": "built",
    "title": {
      "ar": "متجر تجاري، ميفيدا",
      "en": "Retail Store, Mivida"
    },
    "description": {
      "ar": "تصميم ومتابعة تنفيذ فرع علامة إيطالية في ميفيدا على الهيكل: تقسيم الفراغ، أقواس داخلية وتجليدات خشب وحجر بروح فينتاج، جدارية مطبوعة خلف منطقة الجلوس، وتنسيق كامل للكهرباء والتكييف والصرف مع الورش لحد التسليم. الصور الأولى رندر التصميم، وبعدها صور المحل بعد التنفيذ.",
      "en": "Design and site follow-through for an Italian brand's Mivida branch, taken from the shell: the layout, interior arches with wood and stone cladding in a vintage key, a printed mural behind the lounge, and full electrical, HVAC and drainage coordination with the trades through handover. The first images are the design renders; the photos after them show the finished store."
    },
    "client": "Italian Brand",
    "tools": [
      "AutoCAD",
      "Working Drawings",
      "MEP Coordination",
      "Site Supervision"
    ],
    "cover": "/images/projects/mivida-lounge.webp",
    "notes": {
      "/images/projects/mivida-lounge.webp": [
        { "x": 13, "y": 18, "text": { "ar": "أقواس داخلية بروح فينتاج", "en": "Interior arches in a vintage key" } },
        { "x": 17, "y": 48, "text": { "ar": "طوب ظاهر على جوانب الأقواس", "en": "Exposed brick on the sides of the arches" } },
        { "x": 50, "y": 34, "text": { "ar": "جدارية مطبوعة خلف منطقة الجلوس", "en": "A printed mural behind the lounge" } },
        { "x": 63, "y": 11, "text": { "ar": "إضاءة مخفية بطول السقف", "en": "Concealed lighting along the ceiling" } }
      ],
      "/images/projects/mivida-built-01-arches.webp": [
        { "x": 45, "y": 74, "text": { "ar": "أرضية بشكل التيرازو", "en": "Terrazzo-look flooring" } },
        { "x": 31, "y": 19, "text": { "ar": "طوب ظاهر من تحت البياض", "en": "Brick left showing through the plaster" } },
        { "x": 41, "y": 24, "text": { "ar": "جدارية مطبوعة جوه القوس", "en": "A printed mural set inside the arch" } },
        { "x": 54, "y": 40, "text": { "ar": "برافان بيفصل القعدة عن السفرة", "en": "A screen between the lounge and the dining side" } }
      ]
    },
    "gallery": [
      "/images/projects/mivida-lounge.webp",
      "/images/projects/mivida-main-space.webp",
      "/images/projects/mivida-entrance.webp",
      "/images/projects/mivida-partition.webp",
      "/images/projects/mivida-built-01-arches.webp",
      "/images/projects/mivida-built-02-dining-arch.webp",
      "/images/projects/mivida-built-03-red-glass.webp",
      "/images/projects/mivida-built-04-corner.webp",
      "/images/projects/mivida-built-05-mural.webp",
      "/images/projects/mivida-built-06-brick.webp",
      "/images/projects/mivida-built-07-marble.webp",
      "/images/projects/mivida-built-08-terrazzo.webp",
      "/images/projects/mivida-built-09-arch-room.webp",
      "/images/projects/mivida-built-10-axis.webp",
      "/images/projects/mivida-built-11-brick-lounge.webp",
      "/images/projects/mivida-built-12-meeting.webp",
      "/images/projects/mivida-layout-board.webp",
      "/images/projects/mivida-ceiling-plan.webp",
      "/images/projects/mivida-counter-detail.webp"
    ]
  },
  {
    "slug": "kabbani-facades",
    "category": "retail",
    "status": "proposed",
    "title": {
      "ar": "واجهات معرض قباني للأثاث، السادس من أكتوبر",
      "en": "Kabbani Furniture Showroom Facades, 6th of October"
    },
    "description": {
      "ar": "تصميم وإظهار واجهات معرض قباني للأثاث في السادس من أكتوبر: إطارات بتجليد حجري دافئ حوالين واجهات زجاجية بارتفاع المبنى تكشف المعروضات من الشارع، مداخل بارزة متكررة، وإضاءة ليلية تبرز الأعمدة والاسم، مع ممشى أمامي وسور زجاجي وزراعة.",
      "en": "Facade design and visualization for the Kabbani furniture showroom in 6th of October City: warm stone-clad frames around full-height glazing that opens the displays to the street, a rhythm of projecting entrances, night lighting that picks out the piers and the name, and a planted promenade behind a glass boundary wall."
    },
    "client": "Kabbani Furniture",
    "tools": [
      "Facade Design",
      "Lighting Design",
      "3D Visualization"
    ],
    "cover": "/images/projects/kabbani-street.webp",
    "notes": {
      "/images/projects/kabbani-street.webp": [
        { "x": 48, "y": 33, "text": { "ar": "الاسم منوّر على واجهة المبنى", "en": "The name, lit on the face of the building" } },
        { "x": 76, "y": 38, "text": { "ar": "زجاج بارتفاع المبنى يكشف المعروضات من الشارع", "en": "Full-height glazing that opens the displays to the street" } },
        { "x": 69, "y": 55, "text": { "ar": "مداخل بارزة متكررة بتجليد حجري دافئ", "en": "A rhythm of projecting entrances clad in warm stone" } },
        { "x": 45, "y": 72, "text": { "ar": "ممشى أمامي مزروع", "en": "A planted promenade in front" } },
        { "x": 33, "y": 76, "text": { "ar": "سور زجاجي بين الممشى والشارع", "en": "A glass boundary wall between the promenade and the street" } }
      ],
      "/images/projects/kabbani-entrance.webp": [
        { "x": 25, "y": 33, "text": { "ar": "زجاج بارتفاع المبنى يكشف المعروضات", "en": "Full-height glazing that shows the displays" } },
        { "x": 49, "y": 50, "text": { "ar": "أعمدة بإضاءة من فوق ومن تحت", "en": "Piers lit from above and below" } },
        { "x": 68, "y": 68, "text": { "ar": "مدخل بارز بتجليد حجري", "en": "A projecting entrance clad in stone" } }
      ]
    },
    "lighting": {
      "day": "/images/projects/kabbani-front-day.webp",
      "night": "/images/projects/kabbani-front.webp",
      "width": 1600,
      "height": 900
    },
    "gallery": [
      "/images/projects/kabbani-street.webp",
      "/images/projects/kabbani-front.webp",
      "/images/projects/kabbani-entrance.webp",
      "/images/projects/kabbani-promenade.webp"
    ]
  },
  {
    "slug": "store",
    "category": "retail",
    "status": "proposed",
    "title": {
      "ar": "متجر مجوهرات وألماس فاخر",
      "en": "Luxury Jewelry & Diamond Showroom"
    },
    "description": {
      "ar": "تصميم متجر مجوهرات وألماس راقي بواجهات عرض زجاجية مضيئة، كاونترات رخامية فاخرة وتجاليد خشبية دافئة مع إضاءة سبوت متخصصة CRI 95+ لإبراز بريق الذهب والأحجار الكريمة.",
      "en": "High-end luxury jewelry & diamond showroom featuring bespoke illuminated display vitrines, bookmatched marble consultation counters, and calibrated CRI 95+ accent lighting."
    },
    "client": "Luxury Jewelry Brand",
    "tools": [
      "3ds Max",
      "Lumion",
      "Photoshop",
      "Lighting Design"
    ],
    "cover": "/images/projects/jewelry-store-1.webp",
    "gallery": [
      "/images/projects/jewelry-store-1.webp",
      "/images/projects/jewelry-store-2.webp",
      "/images/projects/jewelry-store-3.webp",
      "/images/projects/jewelry-store-4.webp",
      "/images/projects/jewelry-store-5.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/4a33ac187527269.689d265da1ea5.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d7fb64187527269.689d265da2527.png"
    ]
  },
  {
    "slug": "facade",
    "category": "architectural",
    "status": "proposed",
    "title": {
      "ar": "واجهة عمارة سكنية نيوكلاسيك ملكي",
      "en": "Royal Neoclassical Residential Building"
    },
    "description": {
      "ar": "تصميم معماري لواجهة مبنى سكني فاخر من 6 طوابق بالطراز النيوكلاسيكي الملكي، يتضمن مصعداً بانورامياً زجاجياً مدمجاً، شرفات بأعمدة كلاسيكية وتيجان مذهبة، وتكسيات حجرية متينة.",
      "en": "Architectural facade design for a 6-story royal neoclassical residential building featuring an integrated panoramic glass elevator shaft, classical colonnades, and gold-leaf corbels."
    },
    "client": "Private Developer",
    "tools": [
      "AutoCAD",
      "3ds Max",
      "Lumion",
      "Working Drawings"
    ],
    "cover": "/images/projects/neoclassical-building-detail.webp",
    "gallery": [
      "/images/projects/neoclassical-building-detail.webp",
      "/images/projects/neoclassical-building-wide.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/9ff924209462291.689d190e5cacf.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6d4112209462291.689d190e5bb93.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1523de209462291.689d190e5c312.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b99700209462291.689d190e5b353.png"
    ]
  },
  {
    "slug": "dressing",
    "category": "interior",
    "status": "proposed",
    "title": {
      "ar": "غرفة ملابس ودريسنج روم ماستر",
      "en": "Luxury Walk-in Dressing Suite"
    },
    "description": {
      "ar": "تصميم دريسنج روم مفتوح بتوزيع هندسي مدروس، خزائن بيضاء كلاسيكية بإضاءات LED خطية مدمجة، ركن تسريحة بمرآة مضيئة متموجة، ومنطقة جلوس استرخاء مخملية.",
      "en": "Custom walk-in dressing suite with tailored modular joinery, integrated concealed LED channel lighting, organic wavy illuminated vanity mirror, and plush lounge seating."
    },
    "client": "Private Villa Client",
    "tools": [
      "3ds Max",
      "D5 Render",
      "Photoshop"
    ],
    "cover": "/images/projects/master-suite-dressing.webp",
    "gallery": [
      "/images/projects/master-suite-dressing.webp",
      "/images/projects/dressing-vanity.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/01bbc2187967907.65946e7247ca8.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/830c34187967907.65946e7249b08.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/81e02e187967907.65946e7248e20.jpg"
    ]
  },
  {
    "slug": "master-bedroom-proposal",
    "category": "interior",
    "status": "proposed",
    "title": {
      "ar": "جناح النوم الرئيسي الفاخر",
      "en": "Luxury Master Suite"
    },
    "description": {
      "ar": "جناح نوم رئيسي يجمع بين الفخامة والسكينة، جدار خلفي من الرخام الأبيض متصل العروق مع إضاءات دافئة مخفية، ثريا زجاجية كريستالية، وكراسي مخملية زمردية.",
      "en": "Luxury master bedroom suite proposal featuring a bookmatched marble accent wall, warm architectural cove lighting, a statement sculptural chandelier, and emerald velvet lounge chairs."
    },
    "client": "Golden House Design",
    "tools": [
      "3ds Max",
      "Lumion",
      "Photoshop"
    ],
    "cover": "/images/projects/master-bedroom-marble.webp",
    "gallery": [
      "/images/projects/master-bedroom-marble.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2275a6183964601.6549635aa30f1.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/78191f183964601.6549635aa3c3f.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d7ab92183964601.6549635aa4c82.jpg"
    ]
  },
  {
    "slug": "double-height-reception",
    "category": "interior",
    "status": "proposed",
    "title": {
      "ar": "ريسبشن مزدوج الارتفاع",
      "en": "Double-Height Reception"
    },
    "description": {
      "ar": "تصميم داخلي فخم بارتفاع مزدوج لفيلا سكنية، تكسيات رخامية متصلة وثريات معمارية عملاقة مع توزيع إضاءة مدروس لإبراز فخامة الفراغ.",
      "en": "Palatial double-height interior space with continuous bookmatched marble, statement chandeliers, and layered illumination."
    },
    "client": "Compound Villa",
    "tools": [
      "3ds Max",
      "D5 Render",
      "Photoshop"
    ],
    "cover": "/images/projects/double-height-reception.webp",
    "gallery": [
      "/images/projects/double-height-reception.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fe737a231648797.688cd4ec62c63.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/712d22231648797.688cd4ec626d6.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e5ea12231648797.688cd4ec63496.jpg"
    ]
  },
  {
    "slug": "luxe-villa",
    "category": "architectural",
    "status": "design_supervision",
    "title": {
      "ar": "فيلا لوكس ولاندسكيب متكامل",
      "en": "Exterior Architecture & Landscape"
    },
    "description": {
      "ar": "دراسة كتل معمارية ودمج المساحات الخضراء والمسابح مع الكتل السكنية لتحقيق أقصى درجات الخصوصية والجمال الهندسي.",
      "en": "Massing study and seamless integration of landscape and pool areas with residential volumes for ultimate privacy and aesthetic balance."
    },
    "client": "Private Client",
    "tools": [
      "Revit",
      "Lumion",
      "Photoshop"
    ],
    "cover": "/images/projects/luxe-villa.webp",
    "gallery": [
      "/images/projects/luxe-villa.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dcacba209324363.66fd8244941c3.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a7f6c8209324363.66fd82449b656.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/84928f209324363.66fd8244984e3.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1730fd209324363.66fd8244951c2.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/752706209324363.66fd8244921c0.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/14d1d4209324363.66fd824492cfb.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e71fcd209324363.66fd824499b17.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a71624209324363.66fd82449a243.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/b0da73209324363.66fd824494a12.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f8ce3c209324363.66fd824493731.jpg"
    ]
  },
  {
    "slug": "villa-entrance",
    "category": "architectural",
    "status": "design_supervision",
    "title": {
      "ar": "مدخل فيلا ملكي معاصر",
      "en": "Contemporary Villa Entrance"
    },
    "description": {
      "ar": "تصميم مدخل رئيسي لفيلا خاصة بكتل معمارية متدرجة، مسارات مائية وإضاءات أرضية مخفية توجه حركة الزوار نحو الباب الرئيسي.",
      "en": "Monumental private villa entrance featuring terraced volumes, water features, and recessed ground lighting guiding visitors toward the grand foyer."
    },
    "client": "Private Compound Villa",
    "tools": [
      "AutoCAD",
      "3ds Max",
      "D5 Render"
    ],
    "cover": "/images/projects/villa-entrance.webp",
    "gallery": [
      "/images/projects/villa-entrance.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/dcb271194502831.65fcde6154d2c.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/841e1a194502831.65fcde6154154.jpg"
    ]
  },
  {
    "slug": "boss-desk",
    "category": "retail",
    "status": "design_supervision",
    "title": {
      "ar": "مكتب إداري تنفيذي",
      "en": "Executive Office Suite"
    },
    "description": {
      "ar": "بيئة عمل تنفيذية راقية بتكسيات خشبية داكنة وجلسة اجتماعات مدمجة تعكس هوية الشركة وقوتها الإدارية.",
      "en": "High-end corporate executive suite featuring rich wood paneling, acoustic integration, and executive meeting zone."
    },
    "client": "Corporate HQ",
    "tools": [
      "AutoCAD",
      "3ds Max",
      "D5 Render"
    ],
    "cover": "/images/projects/boss-desk.webp",
    "gallery": [
      "/images/projects/boss-desk.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1ba745187385871.6587402ef2021.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4e3f36187385871.6587402ef2b90.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d9430f187385871.6587402ef1217.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f226c7187385871.6587402ef3777.jpg"
    ]
  },
  {
    "slug": "modern-kitchen-360",
    "category": "interior",
    "status": "design_supervision",
    "title": {
      "ar": "مطبخ مودرن بجزيرة رخام",
      "en": "Modern Kitchen with Marble Island"
    },
    "description": {
      "ar": "استغلال هندسي دقيق للمساحات، جزيرة مطبخ رخامية مدمجة مع أحدث أنظمة التخزين والإضاءة الذكية والتهوية المخفية.",
      "en": "Ergonomic kitchen design featuring a monolithic marble island, concealed storage systems, and smart task lighting."
    },
    "client": "Residential Fit-out",
    "tools": [
      "3ds Max",
      "Lumion"
    ],
    "cover": "/images/projects/modern-kitchen-360.webp",
    "gallery": [
      "/images/projects/modern-kitchen-360.webp",
      "https://kuula.co/shareimg/6512-fc76-981f-4805/en_3716/01-cover.jpg"
    ]
  },
  {
    "slug": "roof-design",
    "category": "architectural",
    "status": "built",
    "title": {
      "ar": "تصميم روف وتراس خارجي",
      "en": "Rooftop Terrace & Outdoor Living"
    },
    "description": {
      "ar": "تنسيق موقع خارجي وبرجولات خشبية ومناطق شواء مع مراعاة العزل المائي والحراري للأسطح وتصريف مياه الأمطار.",
      "en": "Rooftop terrace featuring wooden pergolas, fire pit, and BBQ zone with strict waterproofing & thermal insulation engineering."
    },
    "client": "Private Villa",
    "tools": [
      "Lumion",
      "AutoCAD"
    ],
    "cover": "/images/projects/roof-design.webp",
    "gallery": [
      "/images/projects/roof-design.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/3e7e09243825161.6989ff455c333.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3afba3243825161.6989ff455e065.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3147ce243825161.6989ff455d0ec.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6e0882243825161.6989ff455d8cd.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/05187b243825161.6989ff455c966.jpg"
    ]
  },
  {
    "slug": "majles",
    "category": "interior",
    "status": "proposed",
    "title": {
      "ar": "مجلس ضيوف فاخر معاصر",
      "en": "Contemporary Luxury Majles"
    },
    "description": {
      "ar": "تصميم مجلس عربي بطابع مودرن راقي يجمع بين الأصالة وفخامة الخامات والخطوط المعمارية الهادئة مع لمسات ذهبية أنيقة.",
      "en": "Sophisticated contemporary majles blending cultural hospitality with refined materials and minimalist architectural lines."
    },
    "client": "Private Client",
    "tools": [
      "3ds Max",
      "Photoshop"
    ],
    "cover": "/images/projects/majles-luxury.webp",
    "gallery": [
      "/images/projects/majles-luxury.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/fdc30d185126543.655e2db971a72.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/106121185126543.655e2db972538.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ff286a185126543.655e2db972f9d.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/830014185126543.655e2db970f85.jpg"
    ]
  },
  {
    "slug": "neoclassical-apartment",
    "category": "interior",
    "status": "built",
    "title": {
      "ar": "شقة تسليم مفتاح، ماونتن فيو هايد بارك",
      "en": "Turnkey Apartment, Mountain View Hyde Park"
    },
    "description": {
      "ar": "تشطيب كامل من الطوب الأحمر حتى المفتاح: المطبخ والحمام والأسقف والإضاءة والأرضيات والسلم، مع إشراف هندسي على البنود المعمارية والكهربائية وأعمال MEP حتى التسليم. تصميم الروف في الأول بالرندر، وبعده صور الشقة بعد التشطيب.",
      "en": "Turnkey fit-out from bare shell to handover: kitchen, bathroom, ceilings, lighting, floors and stair, with engineering supervision of the architectural, electrical and MEP works. The roof design comes first, as renders, then photos of the finished flat."
    },
    "client": "Mountain View (Hyde Park)",
    "tools": [
      "AutoCAD",
      "MEP Coordination",
      "Site Execution"
    ],
    "cover": "/images/projects/mountain-view-roof-pergola-night.webp",
    "notes": {
      "/images/projects/mountain-view-roof-pergola-night.webp": [
        { "x": 63, "y": 37, "text": { "ar": "برجولا بإضاءة سبوت في السقف", "en": "A pergola with spotlights in its ceiling" } },
        { "x": 26, "y": 52, "text": { "ar": "وحدات إضاءة بتغسل الحيطة لفوق ولتحت", "en": "Wall lights that wash the wall up and down" } },
        { "x": 62, "y": 88, "text": { "ar": "شريط إضاءة مخفي تحت حافة الأرضية", "en": "A concealed light strip under the edge of the deck" } },
        { "x": 22, "y": 74, "text": { "ar": "زراعة بإضاءة أرضية", "en": "Planting lit from the ground" } }
      ]
    },
    "gallery": [
      "/images/projects/mountain-view-roof-pergola-night.webp",
      "/images/projects/mountain-view-roof-bench.webp",
      "/images/projects/mountain-view-roof-terrace-day.webp",
      "/images/projects/mountain-view-roof-dining-night.webp",
      "/images/projects/mountain-view-stair.webp",
      "/images/projects/mountain-view-corridor.webp",
      "/images/projects/mountain-view-bedroom-lit.webp",
      "/images/projects/mountain-view-wardrobe.webp",
      "/images/projects/mountain-view-marble-steps.webp",
      "/images/projects/mountain-view-lit-shelves.webp",
      "/images/projects/mountain-view-upper-room.webp",
      "/images/projects/mountain-view-terrace-dusk.webp",
      "/images/projects/mountain-view-bedroom.webp",
      "/images/projects/mountain-view-kitchen.webp",
      "/images/projects/mountain-view-reception-wall.webp",
      "/images/projects/mountain-view-bathroom.webp",
      "/images/projects/mountain-view-kitchen-run.webp",
      "/images/projects/mountain-view-kitchen-table.webp",
      "/images/projects/mountain-view-reception-window.webp",
      "/images/projects/mountain-view-entrance.webp",
      "/images/projects/mountain-view-bathroom-night.webp"
    ],
    "pairs": [
      { "before": "/images/projects/mountain-view-before-kitchen.webp", "after": "/images/projects/mountain-view-kitchen.webp", "width": 1200, "height": 1800, "place": { "ar": "المطبخ", "en": "Kitchen" } },
      { "before": "/images/projects/mountain-view-before-reception-wall.webp", "after": "/images/projects/mountain-view-reception-wall.webp", "width": 1200, "height": 1152, "place": { "ar": "الريسبشن", "en": "Reception" } },
      { "before": "/images/projects/mountain-view-before-reception-window.webp", "after": "/images/projects/mountain-view-reception-window.webp", "width": 1200, "height": 1500, "place": { "ar": "باب البلكونة", "en": "Balcony door" } },
      { "before": "/images/projects/mountain-view-before-entrance.webp", "after": "/images/projects/mountain-view-entrance.webp", "width": 1200, "height": 1700, "place": { "ar": "المدخل", "en": "Entrance" } },
      { "before": "/images/projects/mountain-view-before-bathroom.webp", "after": "/images/projects/mountain-view-bathroom.webp", "width": 900, "height": 1580, "place": { "ar": "الحمام", "en": "Bathroom" } }
    ]
  },
  {
    "slug": "panoramic-bedroom",
    "category": "interior",
    "status": "design_supervision",
    "title": {
      "ar": "غرفة نوم ضيوف بانورامية",
      "en": "Panoramic Guest Bedroom"
    },
    "description": {
      "ar": "إطلالة بانورامية كاملة مع دراسة وافية للإضاءة الطبيعية والستائر الكهربائية وتوزيع الأثاث بما يحقق أقصى راحة للضيوف.",
      "en": "Panoramic guest bedroom with sweeping glazed views, motorized solar shading integration, and acoustic comfort zoning."
    },
    "client": "Residential Project",
    "tools": [
      "3ds Max",
      "Lumion"
    ],
    "cover": "/images/projects/panoramic-bedroom.webp",
    "gallery": [
      "/images/projects/panoramic-bedroom.webp",
      "https://kuula.co/shareimg/6534-1bbd-0449-1163/en_6767/01-cover.jpg"
    ]
  },
  {
    "slug": "reception-american",
    "category": "interior",
    "status": "design_supervision",
    "title": {
      "ar": "ريسبشن مع مطبخ أمريكي",
      "en": "Open Concept Living"
    },
    "description": {
      "ar": "مفهوم المساحات المفتوحة (Open Concept) يدمج منطقة الاستقبال مع مطبخ أمريكي عصري بركن إفطار رخامي متناسق.",
      "en": "Open-concept living space seamlessly bridging the formal reception with a contemporary American open kitchen and breakfast bar."
    },
    "client": "Modern Apartment",
    "tools": [
      "AutoCAD",
      "3ds Max",
      "Lumion"
    ],
    "cover": "/images/projects/reception-american.webp",
    "gallery": [
      "/images/projects/reception-american.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c1c802179852147.6500c484b4270.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/6c52e6179852147.6500c484b372d.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/434966179852147.6500c484b2b72.jpg"
    ]
  },
  {
    "slug": "bathroom",
    "category": "interior",
    "status": "design_supervision",
    "title": {
      "ar": "حمام ماستر فاخر",
      "en": "Luxury Master Bathroom"
    },
    "description": {
      "ar": "حمام ماستر بتكسيات رخامية متصلة، كابينة شاور زجاج سيكوريت مع أطقم وخلاطات دفن جروهي الألمانية وحوض رخامي معلق.",
      "en": "Luxury master bathroom with floor-to-ceiling porcelain slabs, frameless glass shower enclosure, Grohe concealed brassware, and floating vanity."
    },
    "client": "Villa Master Suite",
    "tools": [
      "3ds Max",
      "D5 Render"
    ],
    "cover": "/images/projects/luxury-bathroom.webp",
    "gallery": [
      "/images/projects/luxury-bathroom.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/1063a8186382467.65746c2ee9fb5.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/030e8f186382467.65746c2ee9101.jpg"
    ]
  },
  {
    "slug": "kitchen-design",
    "category": "interior",
    "status": "design_supervision",
    "title": {
      "ar": "مطبخ عصري مدمج",
      "en": "Contemporary Fitted Kitchen"
    },
    "description": {
      "ar": "مطبخ مودرن مدمج بتشطيبات مات وأجهزة بيلت-إن وتوزيع ميكانيكي وكهربائي دقيق لتسهيل الحركة والعمل.",
      "en": "Modern integrated kitchen featuring matte cabinetry, flush built-in appliances, and precision ergonomic work triangle."
    },
    "client": "Residential Fit-out",
    "tools": [
      "AutoCAD",
      "3ds Max"
    ],
    "cover": "/images/projects/kitchen-design.webp",
    "gallery": [
      "/images/projects/kitchen-design.webp",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/375904243825531.698a121ba5cfe.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/08723d243825531.698a121ba7dfa.png",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/73e500243825531.698a121ba63b9.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/31e5eb243825531.698a121ba70af.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/ea700f243825531.698a121ba6a55.jpg",
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/c58aeb243825531.698a121ba7759.jpg"
    ]
  }
];

export const categories: ProjectCategory[] = ["architectural","interior","retail","industrial"];

export function getProject(slug: string) { return projects.find((p) => p.slug === slug); }

export function countByCategory(category: ProjectCategory | "all") {
  return category === "all" ? projects.length : projects.filter((p) => p.category === category).length;
}

/** The home page's opening selection, in display order. The first one gets the largest tile, the second and last a wide one.
 *  The two built projects open it; the Kabbani facade closes it, because it already fills the hero above.
 *  `focus` picks the part of the picture a tile keeps, as a CSS object-position. */
export const featuredWork: { slug: string; image: string; focus?: string }[] = [
  { slug: "retail-mivida", image: "/images/projects/mivida-lounge.webp" },
  { slug: "neoclassical-apartment", image: "/images/projects/mountain-view-roof-pergola-night.webp", focus: "50% 100%" },
  { slug: "store", image: "/images/projects/jewelry-store-3.webp" },
  { slug: "facade", image: "/images/projects/neoclassical-building-wide.webp" },
  { slug: "double-height-reception", image: "/images/projects/double-height-reception.webp" },
  { slug: "dressing", image: "/images/projects/master-suite-dressing.webp" },
  { slug: "kabbani-facades", image: "/images/projects/kabbani-street.webp" },
];

/** The nine projects /projects opens with; the rest are one click away. */
const highlightSlugs = [
  "retail-mivida",
  "neoclassical-apartment",
  "kabbani-facades",
  "facade",
  "store",
  "double-height-reception",
  "master-bedroom-proposal",
  "majles",
  "roof-design",
];
export const highlights = highlightSlugs.flatMap((slug) => getProject(slug) ?? []);
