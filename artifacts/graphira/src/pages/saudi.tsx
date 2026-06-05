import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { FAQSection } from "@/components/FAQSection";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowLeft } from "react-icons/fa6";
import { Link } from "wouter";

export default function Saudi() {
  return (
    <Layout>
      <SEO 
        title="خدمات التصميم والبراندنج في السعودية | Graphira Design" 
        description="نقدم خدمات تصميم احترافية وبراندنج شامل للشركات في جميع أنحاء المملكة العربية السعودية. شعارات، هويات، وتصاميم سوشيال ميديا."
      />

      <section className="py-24 relative overflow-hidden bg-background border-b border-border">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm font-medium text-primary mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              نخدم جميع مدن المملكة العربية السعودية
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black mb-6 leading-tight"
            >
              تصميم هويات بصرية تعزز تواجدك في <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-accent">السوق السعودي</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
            >
              نحن في Graphira Design نتفهم طبيعة السوق السعودي وثقافة الأعمال فيه. نصمم شعارات، هويات بصرية، ومحتوى تسويقي يتناسب مع رؤية 2030 ويضمن تميز علامتك التجارية في بيئة شديدة التنافسية.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a 
                href="https://wa.me/00966506769798" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 shadow-lg"
              >
                <FaWhatsapp size={20} />
                تواصل عبر واتساب السعودية
              </a>
              <Link 
                href="/" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card hover:bg-card/80 border border-border text-foreground px-8 py-4 rounded-lg font-bold transition-colors"
              >
                استكشف أعمالنا
                <FaArrowLeft />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">خدماتنا في المملكة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4 text-primary">شعار وهوية بصرية</h3>
              <p className="text-muted-foreground mb-6">هويات بصرية متكاملة تعكس الطابع المحلي بقالب عصري واحترافي للشركات والمؤسسات السعودية.</p>
              <Link href="/logo-identity" className="text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors">عرض التفاصيل <FaArrowLeft/></Link>
            </div>
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4 text-primary">تصاميم السوشيال ميديا</h3>
              <p className="text-muted-foreground mb-6">محتوى مرئي جذاب يتوافق مع اهتمامات وثقافة الجمهور السعودي لزيادة التفاعل وبناء الولاء.</p>
              <Link href="/social-media" className="text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors">عرض التفاصيل <FaArrowLeft/></Link>
            </div>
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4 text-primary">الموشن جرافيك</h3>
              <p className="text-muted-foreground mb-6">فيديوهات إعلانية قصيرة ومؤثرة مصممة خصيصاً للانتشار على منصات سناب شات وانستجرام وتويتر.</p>
              <Link href="/motion" className="text-sm font-bold flex items-center gap-2 hover:text-primary transition-colors">عرض التفاصيل <FaArrowLeft/></Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </Layout>
  );
}