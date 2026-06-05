// ============================================================
//  ملف بيانات أعمال Graphira Design
//  لإضافة عمل جديد: انسخ النموذج أسفل كل قسم وعدّل عليه
// ============================================================

// ── الصورة الافتراضية إذا كانت الصورة غير موجودة ──────────────
export const PLACEHOLDER_IMAGE = "https://placehold.co/600x400/111/444?text=Graphira+Design";

// ── دالة الترتيب (الأحدث أولاً) ────────────────────────────────
function sortByDate<T extends { date?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

// ============================================================
//  الأنواع (Interfaces)
// ============================================================

export interface LogoIdentityProject {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  images?: string[];
  description: string;
  tags?: string[];
  date?: string; // "YYYY-MM-DD"
}

export interface SocialMediaDesign {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
  tags?: string[];
  date?: string;
}

export interface MotionWork {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string; // YouTube / Vimeo / mp4
  description: string;
  tags?: string[];
  date?: string;
}

export interface BrandingProject {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  images?: string[];
  description: string;
  tags?: string[];
  date?: string;
}

export interface WebDesignProject {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  images?: string[];
  description: string;
  externalLink?: string;
  tags?: string[];
  date?: string;
}

// ============================================================
//  1) تصميم شعار + هوية بصرية
//
//  نموذج جاهز — انسخه وعدّل عليه:
//  {
//    id: "logo-7",
//    title: "هوية بصرية لشركة XYZ",
//    slug: "company-xyz",
//    thumbnail: "/images/logo/xyz-thumb.jpg",
//    images: [
//      "/images/logo/xyz-1.jpg",
//      "/images/logo/xyz-2.jpg",
//    ],
//    description: "تصميم شعار وهوية بصرية متكاملة لشركة XYZ في السعودية، تشمل دليل استخدام الهوية.",
//    tags: ["هوية بصرية", "لوجو", "براندنج"],
//    date: "2025-05-10",
//  },
// ============================================================
const _logoIdentityProjects: LogoIdentityProject[] = [
  {
    id: "logo-1",
    title: "هوية بصرية 1",
    slug: "logo-identity-1",
    thumbnail: "https://i.ibb.co/0Vj42Ch1/OOAD5X1.png",
    images: [
      "https://i.ibb.co/0Vj42Ch1/OOAD5X1.png",
      "https://i.ibb.co/ymnFNsTy/Branding-06-1-01.jpg",
      "https://i.ibb.co/chzXg9XJ/CIj-010-Converted-01.jpg",
      "https://i.ibb.co/sp0zgXP0/Branding-01-7.jpg",
    ],
    description: "تصميم هوية بصرية متكاملة تشمل الشعار ودليل استخدام الهوية والأدوات التسويقية.",
    tags: ["هوية بصرية", "لوجو", "براندنج"],
    date: "2025-01-01",
  },
  {
    id: "logo-2",
    title: "هوية بصرية 2",
    slug: "logo-identity-2",
    thumbnail: "https://i.ibb.co/bY474HN/Branding-05-3-Converted-01.jpg",
    images: [
      "https://i.ibb.co/bY474HN/Branding-05-3-Converted-01.jpg",
      "https://i.ibb.co/xKYFmmRn/Branding-01-2.jpg",
      "https://i.ibb.co/s96pPVVL/15303-Converted.png",
      "https://i.ibb.co/cSFLxMxV/14974-Converted.png",
    ],
    description: "تصميم شعار وهوية بصرية احترافية مع دليل استخدام الهوية (Brand Guidelines).",
    tags: ["لوجو", "هوية بصرية", "براند غايدلاين"],
    date: "2024-12-01",
  },
  {
    id: "logo-3",
    title: "هوية بصرية 3",
    slug: "logo-identity-3",
    thumbnail: "https://i.ibb.co/ymsBvkKZ/14972-Converted.png",
    images: [
      "https://i.ibb.co/ymsBvkKZ/14972-Converted.png",
      "https://i.ibb.co/jPZw49Zz/21-Converted.png",
      "https://i.ibb.co/N24RXqx5/ONTWNC1.jpg",
      "https://i.ibb.co/Wm5g71B/content-3-Converted.jpg",
    ],
    description: "تصميم هوية بصرية متكاملة تعكس شخصية العلامة التجارية بأسلوب عصري.",
    tags: ["هوية بصرية", "لوجو", "تصميم"],
    date: "2024-11-01",
  },
  {
    id: "logo-4",
    title: "هوية بصرية 4",
    slug: "logo-identity-4",
    thumbnail: "https://i.ibb.co/67NWDBWG/LGS100-Converted.jpg",
    images: [
      "https://i.ibb.co/67NWDBWG/LGS100-Converted.jpg",
      "https://i.ibb.co/9mTNRq39/66633-Converted.jpg",
      "https://i.ibb.co/KpV70Vq0/60292-Converted.jpg",
      "https://i.ibb.co/KMk8tM9/90-Converted.jpg",
    ],
    description: "تصميم شعار احترافي وهوية بصرية شاملة تناسب الشركات والمتاجر في الخليج.",
    tags: ["لوجو", "هوية بصرية", "خليج"],
    date: "2024-10-01",
  },
  {
    id: "logo-5",
    title: "هوية بصرية 5",
    slug: "logo-identity-5",
    thumbnail: "https://i.ibb.co/nqZWLm2s/89-Converted.jpg",
    images: [
      "https://i.ibb.co/nqZWLm2s/89-Converted.jpg",
      "https://i.ibb.co/VYdGf9wY/83-Converted.jpg",
      "https://i.ibb.co/bMgVkkTR/75-Converted.jpg",
      "https://i.ibb.co/Q77ZPMgF/54-Converted.jpg",
    ],
    description: "هوية بصرية متميزة تجمع بين الأصالة والعصرية لعلامة تجارية في السعودية.",
    tags: ["لوجو", "هوية بصرية", "السعودية"],
    date: "2024-09-01",
  },
  {
    id: "logo-6",
    title: "هوية بصرية 6",
    slug: "logo-identity-6",
    thumbnail: "https://i.ibb.co/qF76qpBQ/69-Converted.jpg",
    images: [
      "https://i.ibb.co/qF76qpBQ/69-Converted.jpg",
      "https://i.ibb.co/G4cvDgd7/21-Converted.jpg",
      "https://i.ibb.co/39QxfpKS/19-Converted.jpg",
      "https://i.ibb.co/gL3KjSDZ/14-Converted.jpg",
    ],
    description: "تصميم شعار وهوية بصرية متكاملة مع تطبيقاتها على المطبوعات والوسائط الرقمية.",
    tags: ["لوجو", "هوية بصرية", "مطبوعات"],
    date: "2024-08-01",
  },
  {
    id: "logo-7",
    title: "هوية بصرية 7",
    slug: "logo-identity-7",
    thumbnail: "https://i.ibb.co/1JXBW1KJ/12-Converted.jpg",
    images: [
      "https://i.ibb.co/1JXBW1KJ/12-Converted.jpg",
      "https://i.ibb.co/ccbcTKsn/11-Converted.jpg",
      "https://i.ibb.co/zhtFWCyc/10-Converted.jpg",
      "https://i.ibb.co/hkKGCjX/8-Converted.jpg",
    ],
    description: "هوية بصرية احترافية تعكس قيم العلامة التجارية وتميّزها في السوق.",
    tags: ["هوية بصرية", "لوجو", "براندنج"],
    date: "2024-07-01",
  },
  {
    id: "logo-8",
    title: "هوية بصرية 8",
    slug: "logo-identity-8",
    thumbnail: "https://i.ibb.co/xKzhcwzv/5-Converted.jpg",
    images: [
      "https://i.ibb.co/xKzhcwzv/5-Converted.jpg",
      "https://i.ibb.co/2Y1ShXTX/3-Converted.jpg",
      "https://i.ibb.co/RGtPWPHY/1-Converted-01.jpg",
      "https://i.ibb.co/tpVs0jzZ/2-Converted.jpg",
      "https://i.ibb.co/7xrBPZ1g/1-Converted.jpg",
    ],
    description: "تصميم هوية بصرية متكاملة تشمل جميع التطبيقات من شعار وألوان وخطوط وعناصر تصميمية.",
    tags: ["هوية بصرية", "لوجو", "هوية متكاملة"],
    date: "2024-06-01",
  },
];

export const logoIdentityProjects = sortByDate(_logoIdentityProjects);

// ============================================================
//  2) تصميمات سوشيال ميديا
//
//  نموذج جاهز:
//  {
//    id: "social-7",
//    title: "بوستات انستجرام لكافيه ABC",
//    thumbnail: "/images/social/cafe-abc-thumb.jpg",
//    description: "تصميم 30 بوست شهري لكافيه ABC على انستجرام وفيسبوك.",
//    tags: ["انستجرام", "كافيه", "سوشيال ميديا"],
//    date: "2025-06-01",
//  },
// ============================================================
const _socialMediaDesigns: SocialMediaDesign[] = [
  { id: "social-1",  title: "تصميم سوشيال ميديا 1",  thumbnail: "https://i.ibb.co/9HfnMHGY/www-swishschool-com-34-Converted.jpg",  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2025-01-10" },
  { id: "social-2",  title: "تصميم سوشيال ميديا 2",  thumbnail: "https://i.ibb.co/BVrGvpZd/www-swishschool-com-22-Converted.jpg",  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2025-01-08" },
  { id: "social-3",  title: "تصميم سوشيال ميديا 3",  thumbnail: "https://i.ibb.co/wN1Qf69Y/www-swishschool-com-19-Converted.jpg",  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2025-01-06" },
  { id: "social-4",  title: "تصميم سوشيال ميديا 4",  thumbnail: "https://i.ibb.co/TMWRgr91/www-swishschool-com-9-Converted.jpg",   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2025-01-04" },
  { id: "social-5",  title: "تصميم سوشيال ميديا 5",  thumbnail: "https://i.ibb.co/CKNkRfc9/www-swishschool-com-4-Converted.jpg",   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2025-01-02" },
  { id: "social-6",  title: "تصميم سوشيال ميديا 6",  thumbnail: "https://i.ibb.co/XZzg1NVF/shutterstock-455520919-Converted.jpg",  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلانات"], date: "2024-12-28" },
  { id: "social-7",  title: "تصميم سوشيال ميديا 7",  thumbnail: "https://i.ibb.co/0VVWVBdT/Adobe-Stock-180697303-Converted.jpg",   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلانات"], date: "2024-12-25" },
  { id: "social-8",  title: "تصميم سوشيال ميديا 8",  thumbnail: "https://i.ibb.co/KcYYB93x/Adobe-Stock-178762690-Converted.jpg",   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلانات"], date: "2024-12-22" },
  { id: "social-9",  title: "تصميم سوشيال ميديا 9",  thumbnail: "https://i.ibb.co/XxQPNzZW/Adobe-Stock-163310878-Converted.jpg",   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلانات"], date: "2024-12-20" },
  { id: "social-10", title: "تصميم سوشيال ميديا 10", thumbnail: "https://i.ibb.co/XxN3Mpbd/18168444-Converted.jpg",                description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-12-18" },
  { id: "social-11", title: "تصميم سوشيال ميديا 11", thumbnail: "https://i.ibb.co/5gTFM7ZP/3748068.jpg",                           description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-12-15" },
  { id: "social-12", title: "تصميم سوشيال ميديا 12", thumbnail: "https://i.ibb.co/r27n2TvH/2562575.jpg",                           description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-12-12" },
  { id: "social-13", title: "تصميم سوشيال ميديا 13", thumbnail: "https://i.ibb.co/vx9x3n2k/2562531.jpg",                           description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-12-10" },
  { id: "social-14", title: "تصميم سوشيال ميديا 14", thumbnail: "https://i.ibb.co/Mk46Z9yN/31303-Converted.jpg",                   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-12-08" },
  { id: "social-15", title: "تصميم سوشيال ميديا 15", thumbnail: "https://i.ibb.co/jvSkQ8Gx/18208-Converted.jpg",                   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-12-05" },
  { id: "social-16", title: "تصميم سوشيال ميديا 16", thumbnail: "https://i.ibb.co/VpmVrYQP/17998-Converted.jpg",                   description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-12-03" },
  { id: "social-17", title: "تصميم سوشيال ميديا 17", thumbnail: "https://i.ibb.co/p60Xhmq9/1781-Converted.jpg",                    description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيسبوك"], date: "2024-11-30" },
  { id: "social-18", title: "تصميم سوشيال ميديا 18", thumbnail: "https://i.ibb.co/84PWGhzd/1333-Converted.jpg",                    description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيسبوك"], date: "2024-11-28" },
  { id: "social-19", title: "تصميم سوشيال ميديا 19", thumbnail: "https://i.ibb.co/ZRjfs3dL/1160-Converted.jpg",                    description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيسبوك"], date: "2024-11-25" },
  { id: "social-20", title: "تصميم سوشيال ميديا 20", thumbnail: "https://i.ibb.co/B28jpF9S/65-Converted.jpg",                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-11-22" },
  { id: "social-21", title: "تصميم سوشيال ميديا 21", thumbnail: "https://i.ibb.co/93s91y4c/6-MTcx-MS53-MDI1-Lm4w-MDEu-Mz-VCLn-Ax-Mi4z-NQ-Converted.jpg", description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-11-20" },
  { id: "social-22", title: "تصميم سوشيال ميديا 22", thumbnail: "https://i.ibb.co/YT1gqtwn/3green-Converted.jpg",                  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-11-18" },
  { id: "social-23", title: "تصميم سوشيال ميديا 23", thumbnail: "https://i.ibb.co/whnfPFz0/1-d-G9pb-GV0-IDY-Converted.jpg",        description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "سناب شات"], date: "2024-11-15" },
  { id: "social-24", title: "تصميم سوشيال ميديا 24", thumbnail: "https://i.ibb.co/WpcwfkhB/1-d-G9pb-GV0-IDg-Converted.jpg",        description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "سناب شات"], date: "2024-11-12" },
  { id: "social-25", title: "تصميم سوشيال ميديا 25", thumbnail: "https://i.ibb.co/ZzBv23Jz/Vertical-9-16-premium-cinematic-advertising-202605291038.jpg", description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيديو"], date: "2024-11-10" },
  { id: "social-26", title: "تصميم سوشيال ميديا 26", thumbnail: "https://i.ibb.co/kpZxWGJ/Jenta-Lifestyle-A-person-using-the-product-naturally-Human-connection-2k.png", description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "منتج"], date: "2024-11-08" },
  { id: "social-27", title: "تصميم سوشيال ميديا 27", thumbnail: "https://i.ibb.co/svZbfwnK/Jenta-Creative-Abstract-Composition-Artistic-2k.png",                         description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إبداعي"], date: "2024-11-05" },
  { id: "social-28", title: "تصميم سوشيال ميديا 28", thumbnail: "https://i.ibb.co/0jjfsjW0/gpt-image-2-medium-b-A-hyper-realistic.png",                                  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إبداعي"], date: "2024-11-03" },
  { id: "social-29", title: "تصميم سوشيال ميديا 29", thumbnail: "https://i.ibb.co/FLqtzpHL/gemini-3-pro-image-preview-2k-nano-banana-pro-b-Improving-design-qua-2.jpg",      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "منتج"], date: "2024-11-01" },
  { id: "social-30", title: "تصميم سوشيال ميديا 30", thumbnail: "https://i.ibb.co/8DY3sBX4/gemini-3-pro-image-preview-2k-nano-banana-pro-a.png",                          description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "منتج"], date: "2024-10-28" },
  { id: "social-31", title: "تصميم سوشيال ميديا 31", thumbnail: "https://i.ibb.co/kVH9fzbh/gemini-3-pro-image-preview-2k-nano-banana-pro-a-Use-the-product-imag.png",       description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-10-25" },
  { id: "social-32", title: "تصميم سوشيال ميديا 32", thumbnail: "https://i.ibb.co/v46yRqg2/gemini-3-pro-image-preview-2k-nano-banana-pro-a-An-aerial-photograph-2.png",    description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-10-22" },
  { id: "social-33", title: "تصميم سوشيال ميديا 33", thumbnail: "https://i.ibb.co/nM1Fdr21/gemini-3-pro-image-preview-2k-nano-banana-pro-a-A-hyper-realistic.png",         description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-10-20" },
  { id: "social-34", title: "تصميم سوشيال ميديا 34", thumbnail: "https://i.ibb.co/rfsD8JKy/gemini-2-5-flash-image-preview-nano-banana-b-Based-on-the-image-p-1.png",        description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "إعلان"], date: "2024-10-18" },
  { id: "social-35", title: "تصميم سوشيال ميديا 35", thumbnail: "https://i.ibb.co/XkDp0WKb/eee43e2d-b4a0-4d37-8492-a73b34d33590.png",                                     description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-10-15" },
  { id: "social-36", title: "تصميم سوشيال ميديا 36", thumbnail: "https://i.ibb.co/ZPX7NGs/chat-uncensored-ai-flux-5.png",                                                  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-10-12" },
  { id: "social-37", title: "تصميم سوشيال ميديا 37", thumbnail: "https://i.ibb.co/MD2dxjD6/chat-uncensored-ai-flux-1.png",                                                  description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "بوست"], date: "2024-10-10" },
  { id: "social-38", title: "تصميم سوشيال ميديا 38", thumbnail: "https://i.ibb.co/fYYJcybf/ab1169ca-b653-4250-8deb-f60309cc28f0.png",                                       description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-10-08" },
  { id: "social-39", title: "تصميم سوشيال ميديا 39", thumbnail: "https://i.ibb.co/Z6fGGc6Q/2411e8da-d8b0-4af7-9611-60cf4c94935f.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-10-05" },
  { id: "social-40", title: "تصميم سوشيال ميديا 40", thumbnail: "https://i.ibb.co/xqx1tVzb/793bd0b5-da39-4efc-ba63-50b19e408a9f.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "انستجرام"], date: "2024-10-03" },
  { id: "social-41", title: "تصميم سوشيال ميديا 41", thumbnail: "https://i.ibb.co/mCQ1qSV0/20b19b12-3b3f-4f83-a786-26ee27a966f3.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيسبوك"], date: "2024-10-01" },
  { id: "social-42", title: "تصميم سوشيال ميديا 42", thumbnail: "https://i.ibb.co/3yVVkWDh/019e869f-b4e7-75b5-a43e-e9f4ff346baa.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "فيسبوك"], date: "2024-09-28" },
  { id: "social-43", title: "تصميم سوشيال ميديا 43", thumbnail: "https://i.ibb.co/9HWSCDd8/6f3b423c-c685-401d-8c11-b644a5cba95e.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2024-09-25" },
  { id: "social-44", title: "تصميم سوشيال ميديا 44", thumbnail: "https://i.ibb.co/4n4H7Yxd/3a1778f1-231e-431e-95db-d3377cd3dc66.png",                                      description: "تصميم احترافي لمنصات التواصل الاجتماعي.", tags: ["سوشيال ميديا", "تصميم"], date: "2024-09-22" },
];

export const socialMediaDesigns = sortByDate(_socialMediaDesigns);

// ============================================================
//  3) موشن جرافيك
//
//  نموذج جاهز:
//  {
//    id: "motion-7",
//    title: "فيديو إعلاني لشركة DEF",
//    thumbnail: "/images/motion/def-thumb.jpg",
//    videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
//    description: "تنفيذ فيديو موشن جرافيك 30 ثانية للإعلان عن إطلاق منتج جديد.",
//    tags: ["موشن جرافيك", "إعلان", "يوتيوب"],
//    date: "2025-04-20",
//  },
// ============================================================
const _motionWorks: MotionWork[] = [
  {
    id: "motion-1",
    title: "موشن جرافيك 1",
    thumbnail: "https://i.ibb.co/TDzr3Z5G/Arena-Benchmark-Comparethe-Best-AIModels-ezgif-com-video-to-gif-converter.gif",
    videoUrl: "https://i.ibb.co/TDzr3Z5G/Arena-Benchmark-Comparethe-Best-AIModels-ezgif-com-video-to-gif-converter.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "رسوم متحركة"],
    date: "2025-01-05",
  },
  {
    id: "motion-2",
    title: "موشن جرافيك 2",
    thumbnail: "https://i.ibb.co/7tD37sdw/Main-1080p-7-24-24-ezgif-com-video-to-gif-converter.gif",
    videoUrl: "https://i.ibb.co/7tD37sdw/Main-1080p-7-24-24-ezgif-com-video-to-gif-converter.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "رسوم متحركة"],
    date: "2025-01-03",
  },
  {
    id: "motion-3",
    title: "موشن جرافيك 3",
    thumbnail: "https://i.ibb.co/rKB9xnnm/Logo024-K-7-24-5-ezgif-com-video-to-gif-converter.gif",
    videoUrl: "https://i.ibb.co/rKB9xnnm/Logo024-K-7-24-5-ezgif-com-video-to-gif-converter.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "لوجو متحرك"],
    date: "2025-01-01",
  },
  {
    id: "motion-4",
    title: "موشن جرافيك 4",
    thumbnail: "https://i.ibb.co/Qjh8mhQL/My-Video-7-24-45-ezgif-com-video-to-gif-converter.gif",
    videoUrl: "https://i.ibb.co/Qjh8mhQL/My-Video-7-24-45-ezgif-com-video-to-gif-converter.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "رسوم متحركة"],
    date: "2024-12-28",
  },
  {
    id: "motion-5",
    title: "موشن جرافيك 5",
    thumbnail: "https://i.ibb.co/CpGwsYdK/motion-graphics-3-compressed.gif",
    videoUrl: "https://i.ibb.co/CpGwsYdK/motion-graphics-3-compressed.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "إعلان"],
    date: "2024-12-25",
  },
  {
    id: "motion-6",
    title: "موشن جرافيك 6",
    thumbnail: "https://i.ibb.co/v6N8FjbM/motion-graphics-1-compressed.gif",
    videoUrl: "https://i.ibb.co/v6N8FjbM/motion-graphics-1-compressed.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "إعلان"],
    date: "2024-12-22",
  },
  {
    id: "motion-7",
    title: "موشن جرافيك 7",
    thumbnail: "https://i.ibb.co/Z6TxHZwy/motion-graphics-2-compressed.gif",
    videoUrl: "https://i.ibb.co/Z6TxHZwy/motion-graphics-2-compressed.gif",
    description: "موشن جرافيك احترافي بحركة سلسة وتأثيرات بصرية مميزة.",
    tags: ["موشن جرافيك", "رسوم متحركة"],
    date: "2024-12-20",
  },
];

export const motionWorks = sortByDate(_motionWorks);

// ============================================================
//  4) براندنج
//
//  نموذج جاهز:
//  {
//    id: "brand-7",
//    title: "براندنج كامل لمطعم GHI",
//    slug: "restaurant-ghi",
//    thumbnail: "/images/branding/ghi-thumb.jpg",
//    images: [
//      "/images/branding/ghi-1.jpg",
//      "/images/branding/ghi-2.jpg",
//    ],
//    description: "مشروع براندنج متكامل يشمل الشعار، الهوية البصرية، المطبوعات، وبروفايل الشركة.",
//    tags: ["براندنج", "مطعم", "هوية متكاملة"],
//    date: "2025-03-15",
//  },
// ============================================================
const _brandingProjects: BrandingProject[] = [
  {
    id: "brand-1",
    title: "براندنج متكامل لمتجر ملابس",
    slug: "clothing-store-branding",
    thumbnail: "https://picsum.photos/seed/brand1/600/400",
    images: [
      "https://picsum.photos/seed/brand1a/800/600",
      "https://picsum.photos/seed/brand1b/800/600",
    ],
    description: "براندنج شامل لمتجر ملابس في جدة يشمل الهوية البصرية، الكيس، الملصقات والمطبوعات.",
    tags: ["براندنج", "ملابس", "متجر"],
    date: "2024-12-01",
  },
  {
    id: "brand-2",
    title: "هوية تجارية لشركة عقارات",
    slug: "real-estate-branding",
    thumbnail: "https://picsum.photos/seed/brand2/600/400",
    images: [
      "https://picsum.photos/seed/brand2a/800/600",
      "https://picsum.photos/seed/brand2b/800/600",
    ],
    description: "تطوير هوية تجارية كاملة لشركة عقارات في الرياض تشمل بروفايل الشركة والمطبوعات.",
    tags: ["عقارات", "هوية تجارية", "بروفايل"],
    date: "2024-10-20",
  },
  {
    id: "brand-3",
    title: "براندنج لمنتج عناية بالبشرة",
    slug: "skincare-branding",
    thumbnail: "https://picsum.photos/seed/brand3/600/400",
    images: ["https://picsum.photos/seed/brand3a/800/600"],
    description: "تصميم هوية بصرية وتغليف (Packaging) لمنتج عناية بالبشرة في السوق الخليجي.",
    tags: ["تجميل", "تغليف", "براندنج"],
    date: "2024-09-01",
  },
  {
    id: "brand-4",
    title: "بروفايل شركة مقاولات",
    slug: "construction-profile",
    thumbnail: "https://picsum.photos/seed/brand4/600/400",
    images: ["https://picsum.photos/seed/brand4a/800/600"],
    description: "تصميم بروفايل شركة احترافي وكتالوج خدمات لشركة مقاولات في الخليج.",
    tags: ["بروفايل", "مقاولات", "كتالوج"],
    date: "2024-07-15",
  },
  {
    id: "brand-5",
    title: "هوية بصرية لمركز تدريب",
    slug: "training-center-identity",
    thumbnail: "https://picsum.photos/seed/brand5/600/400",
    images: [
      "https://picsum.photos/seed/brand5a/800/600",
      "https://picsum.photos/seed/brand5b/800/600",
    ],
    description: "هوية بصرية كاملة لمركز تدريب مهني في المنطقة الشرقية.",
    tags: ["تدريب", "هوية بصرية", "تعليم"],
    date: "2024-06-05",
  },
  {
    id: "brand-6",
    title: "براندنج مشروع مطاعم",
    slug: "restaurant-chain-branding",
    thumbnail: "https://picsum.photos/seed/brand6/600/400",
    images: ["https://picsum.photos/seed/brand6a/800/600"],
    description: "براندنج متكامل لسلسلة مطاعم جديدة تغطي الخليج العربي.",
    tags: ["مطاعم", "سلسلة", "براندنج"],
    date: "2024-04-01",
  },
];

export const brandingProjects = sortByDate(_brandingProjects);

// ============================================================
//  5) تصميم مواقع
//
//  نموذج جاهز:
//  {
//    id: "web-7",
//    title: "تصميم موقع شركة JKL",
//    slug: "company-jkl-website",
//    thumbnail: "/images/web/jkl-thumb.jpg",
//    images: [
//      "/images/web/jkl-1.jpg",
//      "/images/web/jkl-2.jpg",
//    ],
//    description: "تصميم UI/UX لموقع شركة استشارات إدارية مع التركيز على تجربة المستخدم.",
//    externalLink: "https://www.company-jkl.com",
//    tags: ["UI/UX", "موقع شركة", "استشارات"],
//    date: "2025-05-01",
//  },
// ============================================================
const _webDesignProjects: WebDesignProject[] = [
  {
    id: "web-1",
    title: "تصميم موقع 1",
    slug: "web-design-1",
    thumbnail: "https://i.ibb.co/3mjKjK0b/steptodown-com956334.jpg",
    images: [
      "https://i.ibb.co/3mjKjK0b/steptodown-com956334.jpg",
      "https://i.ibb.co/rK7W9vDH/steptodown-com873910.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2025-01-01",
  },
  {
    id: "web-2",
    title: "تصميم موقع 2",
    slug: "web-design-2",
    thumbnail: "https://i.ibb.co/rK7W9vDH/steptodown-com873910.jpg",
    images: [
      "https://i.ibb.co/rK7W9vDH/steptodown-com873910.jpg",
      "https://i.ibb.co/5WkDJfX7/steptodown-com821785.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-12-15",
  },
  {
    id: "web-3",
    title: "تصميم موقع 3",
    slug: "web-design-3",
    thumbnail: "https://i.ibb.co/5WkDJfX7/steptodown-com821785.jpg",
    images: [
      "https://i.ibb.co/5WkDJfX7/steptodown-com821785.jpg",
      "https://i.ibb.co/xq4CPFTL/steptodown-com817164.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-11-20",
  },
  {
    id: "web-4",
    title: "تصميم موقع 4",
    slug: "web-design-4",
    thumbnail: "https://i.ibb.co/xq4CPFTL/steptodown-com817164.jpg",
    images: [
      "https://i.ibb.co/xq4CPFTL/steptodown-com817164.jpg",
      "https://i.ibb.co/4nKMgpWX/steptodown-com785800.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-10-10",
  },
  {
    id: "web-5",
    title: "تصميم موقع 5",
    slug: "web-design-5",
    thumbnail: "https://i.ibb.co/4nKMgpWX/steptodown-com785800.jpg",
    images: [
      "https://i.ibb.co/4nKMgpWX/steptodown-com785800.jpg",
      "https://i.ibb.co/zVxSzSDx/steptodown-com695211.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-09-05",
  },
  {
    id: "web-6",
    title: "تصميم موقع 6",
    slug: "web-design-6",
    thumbnail: "https://i.ibb.co/zVxSzSDx/steptodown-com695211.jpg",
    images: [
      "https://i.ibb.co/zVxSzSDx/steptodown-com695211.jpg",
      "https://i.ibb.co/DPTjzJCK/steptodown-com307494.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-08-01",
  },
  {
    id: "web-7",
    title: "تصميم موقع 7",
    slug: "web-design-7",
    thumbnail: "https://i.ibb.co/DPTjzJCK/steptodown-com307494.jpg",
    images: [
      "https://i.ibb.co/DPTjzJCK/steptodown-com307494.jpg",
      "https://i.ibb.co/PGsp1k7z/steptodown-com126962.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-07-15",
  },
  {
    id: "web-8",
    title: "تصميم موقع 8",
    slug: "web-design-8",
    thumbnail: "https://i.ibb.co/PGsp1k7z/steptodown-com126962.jpg",
    images: [
      "https://i.ibb.co/PGsp1k7z/steptodown-com126962.jpg",
    ],
    description: "تصميم موقع احترافي متجاوب ومحسّن لمحركات البحث.",
    tags: ["تصميم مواقع", "UI/UX"],
    date: "2024-06-10",
  },
];

export const webDesignProjects = sortByDate(_webDesignProjects);

// ============================================================
//  الأسئلة الشائعة (FAQ)
// ============================================================
export const faqs = [
  {
    q: "هل تقدمون خدمات التصميم عن بُعد داخل السعودية والخليج؟",
    a: "نعم، نقدم خدماتنا عن بُعد لجميع عملائنا في المملكة العربية السعودية ودول الخليج بجودة وكفاءة عالية وتواصل مستمر.",
  },
  {
    q: "ما الملفات التي يتم تسليمها بعد تصميم الشعار؟",
    a: "نقوم بتسليم جميع الملفات المصدرية الأصلية (AI, EPS, PDF) بالإضافة إلى الصيغ الشائعة مثل (PNG, JPG, SVG) بخلفية شفافة وملونة.",
  },
  {
    q: "هل تشمل الهوية البصرية دليل استخدام الهوية (Brand Guidelines)؟",
    a: "بالتأكيد، تصميم الهوية البصرية المتكاملة يشمل دليلاً شاملاً يوضح كيفية استخدام الشعار، الألوان، الخطوط والتطبيقات المختلفة للحفاظ على اتساق العلامة التجارية.",
  },
  {
    q: "هل توفرون باقات تصميمات سوشيال ميديا شهرية للشركات في الخليج؟",
    a: "نعم، نوفر باقات مرنة ومتنوعة لتصاميم السوشيال ميديا تناسب احتياجات الشركات والمتاجر الإلكترونية لتعزيز حضورهم الرقمي.",
  },
  {
    q: "هل يمكن تنفيذ موشن جرافيك مناسب لإعلانات سناب شات وانستجرام؟",
    a: "نعم، نقوم بتصميم مقاطع موشن جرافيك مخصصة بأبعاد وفترات زمنية تتناسب تماماً مع منصات سناب شات، انستجرام، وتيك توك لتحقيق أعلى نسبة تفاعل.",
  },
  {
    q: "هل تصميم المواقع يشمل تحسين السرعة وتجربة الجوال؟",
    a: "نعم، جميع المواقع التي نصممها متجاوبة بالكامل مع الأجهزة المحمولة ومحسنة لسرعة التحميل وتجربة المستخدم لضمان أداء ممتاز.",
  },
  {
    q: "كيف يتم التسعير ومدة التنفيذ؟",
    a: "يتم تحديد السعر ومدة التنفيذ بناءً على حجم ونوع المشروع بعد مناقشة المتطلبات بدقة. نحرص دائماً على تقديم أسعار تنافسية وجدول زمني واضح.",
  },
];
