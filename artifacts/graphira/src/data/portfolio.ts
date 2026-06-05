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
    title: "هوية بصرية لشركة ناشئة",
    slug: "startup-identity",
    thumbnail: "https://picsum.photos/seed/logo1/600/400",
    images: [
      "https://picsum.photos/seed/logo1a/800/600",
      "https://picsum.photos/seed/logo1b/800/600",
      "https://picsum.photos/seed/logo1c/800/600",
    ],
    description: "تصميم هوية بصرية متكاملة لشركة ناشئة في مجال التقنية، تشمل الشعار ودليل استخدام الهوية والأدوات التسويقية.",
    tags: ["هوية بصرية", "لوجو", "تقنية"],
    date: "2024-11-01",
  },
  {
    id: "logo-2",
    title: "شعار مطعم فاخر",
    slug: "luxury-restaurant-logo",
    thumbnail: "https://picsum.photos/seed/logo2/600/400",
    images: [
      "https://picsum.photos/seed/logo2a/800/600",
      "https://picsum.photos/seed/logo2b/800/600",
    ],
    description: "تصميم شعار وهوية بصرية لمطعم فاخر في الرياض مع دليل استخدام الهوية (Brand Guidelines).",
    tags: ["مطاعم", "لوجو", "هوية بصرية"],
    date: "2024-09-15",
  },
  {
    id: "logo-3",
    title: "هوية بصرية لمتجر إلكتروني",
    slug: "ecommerce-identity",
    thumbnail: "https://picsum.photos/seed/logo3/600/400",
    images: [
      "https://picsum.photos/seed/logo3a/800/600",
      "https://picsum.photos/seed/logo3b/800/600",
    ],
    description: "تصميم هوية بصرية كاملة لمتجر إلكتروني متخصص في الملابس في الخليج العربي.",
    tags: ["متجر", "إلكتروني", "هوية بصرية"],
    date: "2024-08-20",
  },
  {
    id: "logo-4",
    title: "شعار كافيه عصري",
    slug: "modern-cafe-logo",
    thumbnail: "https://picsum.photos/seed/logo4/600/400",
    images: ["https://picsum.photos/seed/logo4a/800/600"],
    description: "تصميم شعار عصري لكافيه في جدة يعكس هوية العلامة التجارية بشكل مميز.",
    tags: ["كافيه", "لوجو", "عصري"],
    date: "2024-07-05",
  },
  {
    id: "logo-5",
    title: "هوية بصرية لعيادة طبية",
    slug: "medical-clinic-identity",
    thumbnail: "https://picsum.photos/seed/logo5/600/400",
    images: [
      "https://picsum.photos/seed/logo5a/800/600",
      "https://picsum.photos/seed/logo5b/800/600",
    ],
    description: "تصميم هوية بصرية احترافية لعيادة طبية متخصصة في الكويت.",
    tags: ["طب", "هوية بصرية", "عيادة"],
    date: "2024-06-10",
  },
  {
    id: "logo-6",
    title: "شعار شركة مقاولات",
    slug: "construction-company-logo",
    thumbnail: "https://picsum.photos/seed/logo6/600/400",
    images: ["https://picsum.photos/seed/logo6a/800/600"],
    description: "تصميم شعار احترافي لشركة مقاولات في المنطقة الشرقية.",
    tags: ["مقاولات", "لوجو", "شركة"],
    date: "2024-05-01",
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
    title: "موقع شركة استشارات",
    slug: "consulting-website",
    thumbnail: "https://picsum.photos/seed/web1/600/400",
    images: [
      "https://picsum.photos/seed/web1a/800/600",
      "https://picsum.photos/seed/web1b/800/600",
    ],
    description: "تصميم موقع شركة استشارات إدارية متجاوب ومحسّن لمحركات البحث.",
    externalLink: "https://example.com",
    tags: ["موقع شركة", "UI/UX", "استشارات"],
    date: "2024-12-10",
  },
  {
    id: "web-2",
    title: "Landing Page لمنتج تقني",
    slug: "tech-product-landing",
    thumbnail: "https://picsum.photos/seed/web2/600/400",
    images: ["https://picsum.photos/seed/web2a/800/600"],
    description: "تصميم صفحة هبوط (Landing Page) عالية التحويل لمنتج تقني.",
    tags: ["Landing Page", "تقنية", "تحويل"],
    date: "2024-11-05",
  },
  {
    id: "web-3",
    title: "موقع متجر إلكتروني",
    slug: "ecommerce-website",
    thumbnail: "https://picsum.photos/seed/web3/600/400",
    images: [
      "https://picsum.photos/seed/web3a/800/600",
      "https://picsum.photos/seed/web3b/800/600",
    ],
    description: "تصميم واجهة متجر إلكتروني متكامل لبيع المنتجات في الخليج.",
    tags: ["متجر", "إلكتروني", "UI/UX"],
    date: "2024-09-20",
  },
  {
    id: "web-4",
    title: "موقع عيادة طبية",
    slug: "medical-website",
    thumbnail: "https://picsum.photos/seed/web4/600/400",
    images: ["https://picsum.photos/seed/web4a/800/600"],
    description: "تصميم موقع عيادة طبية مع نظام حجز مواعيد.",
    tags: ["طب", "موقع", "حجز"],
    date: "2024-08-01",
  },
  {
    id: "web-5",
    title: "بورتفوليو مصور",
    slug: "photographer-portfolio",
    thumbnail: "https://picsum.photos/seed/web5/600/400",
    images: ["https://picsum.photos/seed/web5a/800/600"],
    description: "تصميم موقع بورتفوليو احترافي لمصور فوتوغرافي في السعودية.",
    externalLink: "https://example.com",
    tags: ["بورتفوليو", "تصوير", "فري لانس"],
    date: "2024-07-05",
  },
  {
    id: "web-6",
    title: "موقع مطعم مع قائمة إلكترونية",
    slug: "restaurant-website",
    thumbnail: "https://picsum.photos/seed/web6/600/400",
    images: ["https://picsum.photos/seed/web6a/800/600"],
    description: "تصميم موقع مطعم يشمل قائمة الطعام وآلية التوصيل.",
    tags: ["مطعم", "قائمة", "توصيل"],
    date: "2024-05-10",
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
