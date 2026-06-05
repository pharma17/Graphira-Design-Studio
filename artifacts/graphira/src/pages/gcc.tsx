import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { FAQSection } from "@/components/FAQSection";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowLeft } from "react-icons/fa6";
import { Link } from "wouter";

export default function GCC() {
  return (
    <Layout>
      <SEO 
        title="خدمات التصميم والبراندنج في الخليج | Graphira Design" 
        description="وكالة تصميم إبداعية تقدم خدمات البراندنج والهوية البصرية للشركات في دول الخليج (الإمارات، الكويت، قطر، عمان، البحرين)."
      />

      <section className="py-24 relative overflow-hidden bg-background border-b border-border">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm font-medium text-accent mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              نخدم جميع دول مجلس التعاون الخليجي
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black mb-6 leading-tight"
            >
              تصميم إبداعي للشركات الطموحة في <span className="text-transparent bg-clip-text bg-gradient-to-l from-accent to-primary">دول الخليج</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto"
            >
              نقدم حلول تصميم متكاملة من الشعارات والهويات البصرية إلى المحتوى الرقمي المبتكر، مصممة خصيصاً لتلبي تطلعات ومعايير السوق الخليجي عالي الجودة والاحترافية.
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 shadow-lg"
              >
                <FaWhatsapp size={20} />
                تواصل معنا عبر واتساب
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">لماذا تختار Graphira Design في الخليج؟</h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center shrink-0 text-accent font-bold text-xl">1</div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">جودة عالمية ولمسة محلية</h3>
                    <p className="text-muted-foreground">نجمع بين المعايير العالمية في التصميم وفهمنا العميق للثقافة والذوق الخليجي.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center shrink-0 text-accent font-bold text-xl">2</div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">مرونة في التواصل</h3>
                    <p className="text-muted-foreground">آلية عمل مرنة عن بُعد تضمن تواصل مستمر وتسليم في المواعيد المحددة أينما كنت.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center shrink-0 text-accent font-bold text-xl">3</div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">حلول متكاملة للبراندنج</h3>
                    <p className="text-muted-foreground">من الفكرة الأولى وحتى إطلاق العلامة التجارية، نوفر لك كل ما تحتاجه للنجاح الرقمي.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/branding" className="bg-background rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors group">
                <h4 className="font-bold mb-2 group-hover:text-accent transition-colors">براندنج متكامل</h4>
                <p className="text-sm text-muted-foreground">استراتيجيات قوية لبناء علامتك</p>
              </Link>
              <Link href="/social-media" className="bg-background rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors group">
                <h4 className="font-bold mb-2 group-hover:text-accent transition-colors">سوشيال ميديا</h4>
                <p className="text-sm text-muted-foreground">تصاميم لشبكات التواصل</p>
              </Link>
              <Link href="/motion" className="bg-background rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors group">
                <h4 className="font-bold mb-2 group-hover:text-accent transition-colors">موشن جرافيك</h4>
                <p className="text-sm text-muted-foreground">فيديوهات تسويقية جذابة</p>
              </Link>
              <Link href="/web-design" className="bg-background rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors group">
                <h4 className="font-bold mb-2 group-hover:text-accent transition-colors">تصميم مواقع</h4>
                <p className="text-sm text-muted-foreground">واجهات مستخدم احترافية</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </Layout>
  );
}