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
  {
    id: "social-1",
    title: "تصاميم سوشيال ميديا لمطعم",
    thumbnail: "https://picsum.photos/seed/social1/600/400",
    description: "تصميم بوستات انستجرام وفيسبوك لمطعم شهير في الرياض.",
    tags: ["انستجرام", "فيسبوك", "مطعم"],
    date: "2024-11-15",
  },
  {
    id: "social-2",
    title: "حملة إعلانية لمتجر أزياء",
    thumbnail: "https://picsum.photos/seed/social2/600/400",
    description: "تصميم حملة إعلانية متكاملة على السوشيال ميديا لمتجر أزياء في دبي.",
    tags: ["إعلانات", "أزياء", "سوشيال ميديا"],
    date: "2024-10-01",
  },
  {
    id: "social-3",
    title: "تصاميم سناب شات لمنتج جديد",
    thumbnail: "https://picsum.photos/seed/social3/600/400",
    description: "تصميم إعلانات سناب شات لإطلاق منتج جديد في السوق السعودي.",
    tags: ["سناب شات", "إعلانات", "منتج"],
    date: "2024-09-20",
  },
  {
    id: "social-4",
    title: "بوستات تويتر لشركة تقنية",
    thumbnail: "https://picsum.photos/seed/social4/600/400",
    description: "تصميم تمبلت بوستات تويتر/X لشركة تقنية بهوية موحدة.",
    tags: ["تويتر", "تقنية", "هوية موحدة"],
    date: "2024-08-05",
  },
  {
    id: "social-5",
    title: "تصاميم رمضانية لكافيه",
    thumbnail: "https://picsum.photos/seed/social5/600/400",
    description: "تصميم حملة رمضانية متكاملة لكافيه على جميع منصات التواصل الاجتماعي.",
    tags: ["رمضان", "كافيه", "حملة"],
    date: "2024-03-10",
  },
  {
    id: "social-6",
    title: "بوستات لينكدإن لشركة استشارات",
    thumbnail: "https://picsum.photos/seed/social6/600/400",
    description: "تصميم محتوى لينكدإن احترافي لشركة استشارات إدارية في الخليج.",
    tags: ["لينكدإن", "استشارات", "محتوى"],
    date: "2024-02-01",
  },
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
    title: "فيديو إعلاني لمطعم",
    thumbnail: "https://picsum.photos/seed/motion1/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "فيديو موشن جرافيك إعلاني لمطعم في الرياض لحملة رمضان.",
    tags: ["موشن جرافيك", "مطعم", "إعلان"],
    date: "2024-11-01",
  },
  {
    id: "motion-2",
    title: "مقدمة برنامج قناة يوتيوب",
    thumbnail: "https://picsum.photos/seed/motion2/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "تصميم مقدمة (Intro) احترافية لقناة يوتيوب متخصصة في التقنية.",
    tags: ["يوتيوب", "إنترو", "موشن"],
    date: "2024-10-15",
  },
  {
    id: "motion-3",
    title: "إعلان سناب شات 15 ثانية",
    thumbnail: "https://picsum.photos/seed/motion3/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "إنتاج فيديو إعلاني قصير 15 ثانية لمنتجات تجميل على سناب شات.",
    tags: ["سناب شات", "إعلان", "تجميل"],
    date: "2024-09-05",
  },
  {
    id: "motion-4",
    title: "فيديو تعريفي بشركة",
    thumbnail: "https://picsum.photos/seed/motion4/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "فيديو موشن جرافيك تعريفي بشركة استشارات في دبي، مدة 60 ثانية.",
    tags: ["تعريف", "شركة", "موشن"],
    date: "2024-08-20",
  },
  {
    id: "motion-5",
    title: "إعلان إطلاق منتج",
    thumbnail: "https://picsum.photos/seed/motion5/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "فيديو إعلاني لإطلاق منتج جديد في السوق الخليجي.",
    tags: ["إطلاق منتج", "إعلان", "خليج"],
    date: "2024-07-10",
  },
  {
    id: "motion-6",
    title: "رسوم متحركة شرح خدمة",
    thumbnail: "https://picsum.photos/seed/motion6/600/400",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "فيديو تفسيري (Explainer) بالرسوم المتحركة لشرح خدمة تقنية.",
    tags: ["إكسبلينر", "تقنية", "رسوم متحركة"],
    date: "2024-06-01",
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
