export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  images?: string[];
  description: string;
  tags?: string[];
  videoUrl?: string;
  externalLink?: string;
}

const generateItems = (prefix: string, count: number, section: string): PortfolioItem[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: `مشروع ${section} ${i + 1}`,
    slug: `${prefix}-project-${i + 1}`,
    thumbnail: `https://picsum.photos/seed/${prefix}${i + 1}/600/400`,
    images: [
      `https://picsum.photos/seed/${prefix}${i + 1}a/800/600`,
      `https://picsum.photos/seed/${prefix}${i + 1}b/800/600`,
      `https://picsum.photos/seed/${prefix}${i + 1}c/800/600`
    ],
    description: `وصف تفصيلي لمشروع ${section} رقم ${i + 1}. تم تنفيذ هذا المشروع باستخدام أحدث التقنيات ليعكس هوية العلامة التجارية بشكل مثالي، مع التركيز على أدق التفاصيل وتجربة المستخدم.`,
    tags: [section, 'تصميم احترافي', 'هوية بصرية'],
    videoUrl: prefix === 'motion' ? 'https://www.w3schools.com/html/mov_bbb.mp4' : undefined,
    externalLink: prefix === 'web' ? 'https://example.com' : undefined,
  }));
};

export const logoIdentityProjects = generateItems('logo', 6, 'شعار وهوية بصرية');
export const socialMediaDesigns = generateItems('social', 6, 'سوشيال ميديا');
export const motionWorks = generateItems('motion', 6, 'موشن جرافيك');
export const brandingProjects = generateItems('brand', 6, 'براندنج');
export const webDesignProjects = generateItems('web', 6, 'تصميم مواقع');

export const faqs = [
  {
    q: "هل تقدمون خدمات التصميم عن بُعد داخل السعودية والخليج؟",
    a: "نعم، نقدم خدماتنا عن بُعد لجميع عملائنا في المملكة العربية السعودية ودول الخليج بجودة وكفاءة عالية وتواصل مستمر."
  },
  {
    q: "ما الملفات التي يتم تسليمها بعد تصميم الشعار؟",
    a: "نقوم بتسليم جميع الملفات المصدرية الأصلية (AI, EPS, PDF) بالإضافة إلى الصيغ الشائعة مثل (PNG, JPG, SVG) بخلفية شفافة وملونة."
  },
  {
    q: "هل تشمل الهوية البصرية دليل استخدام الهوية (Brand Guidelines)؟",
    a: "بالتأكيد، تصميم الهوية البصرية المتكاملة يشمل دليلاً شاملاً يوضح كيفية استخدام الشعار، الألوان، الخطوط والتطبيقات المختلفة للحفاظ على اتساق العلامة التجارية."
  },
  {
    q: "هل توفرون باقات تصميمات سوشيال ميديا شهرية للشركات في الخليج؟",
    a: "نعم، نوفر باقات مرنة ومتنوعة لتصاميم السوشيال ميديا تناسب احتياجات الشركات والمتاجر الإلكترونية لتعزيز حضورهم الرقمي."
  },
  {
    q: "هل يمكن تنفيذ موشن جرافيك مناسب لإعلانات سناب شات وانستجرام؟",
    a: "نعم، نقوم بتصميم مقاطع موشن جرافيك مخصصة بأبعاد وفترات زمنية تتناسب تماماً مع منصات سناب شات، انستجرام، وتيك توك لتحقيق أعلى نسبة تفاعل."
  },
  {
    q: "هل تصميم المواقع يشمل تحسين السرعة وتجربة الجوال؟",
    a: "نعم، جميع المواقع التي نصممها متجاوبة بالكامل مع الأجهزة المحمولة ومحسنة لسرعة التحميل وتجربة المستخدم لضمان أداء ممتاز."
  },
  {
    q: "كيف يتم التسعير ومدة التنفيذ؟",
    a: "يتم تحديد السعر ومدة التنفيذ بناءً على حجم ونوع المشروع بعد مناقشة المتطلبات بدقة. نحرص دائماً على تقديم أسعار تنافسية وجدول زمني واضح."
  }
];
