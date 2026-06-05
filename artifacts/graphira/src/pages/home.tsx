import { Layout } from "@/components/layout/Layout";
import { FAQSection } from "@/components/FAQSection";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { FaWhatsapp, FaEnvelope, FaArrowLeft } from "react-icons/fa6";
import { logoIdentityProjects, motionWorks, brandingProjects, webDesignProjects } from "@/data/portfolio";

export default function Home() {
  const services = [
    { title: "شعار وهوية بصرية", desc: "تصميم شعارات مبتكرة وبناء هوية بصرية كاملة تعكس قيم علامتك التجارية وتزيد من احترافيتها.", href: "/logo-identity", icon: "🎨" },
    { title: "سوشيال ميديا", desc: "تصاميم إبداعية لوسائل التواصل الاجتماعي تزيد من تفاعل الجمهور وتعزز تواجدك الرقمي.", href: "/social-media", icon: "📱" },
    { title: "موشن جرافيك", desc: "فيديوهات متحركة جذابة تشرح فكرتك وتسوّق لخدماتك بطريقة تفاعلية ومؤثرة.", href: "/motion", icon: "🎬" },
    { title: "براندنج", desc: "استراتيجيات وبناء علامة تجارية شاملة تضمن لك التفرد في السوق والوصول لجمهورك المستهدف.", href: "/branding", icon: "✨" },
    { title: "تصميم مواقع", desc: "واجهات مستخدم احترافية وتصاميم مواقع عصرية ومناسبة لجميع الأجهزة لتجربة مستخدم مثالية.", href: "/web-design", icon: "💻" },
  ];

  // Get a mix of latest projects
  const recentWorks = [
    ...logoIdentityProjects.slice(0, 2),
    ...motionWorks.slice(0, 2),
    ...brandingProjects.slice(0, 2),
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex-1 text-center lg:text-right"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-sm font-medium mb-6 text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                متاح لاستقبال مشاريع جديدة
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 text-foreground leading-tight tracking-tight">
                تصميم يُحدث <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-accent">تأثيراً حقيقياً</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                <strong className="text-foreground">Graphira Design</strong> بقيادة <strong className="text-foreground">هاني يونس</strong>. نصنع هويات بصرية، تصاميم سوشيال ميديا، وموشن جرافيك للشركات الطموحة في السعودية والخليج.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a 
                  href="https://wa.me/00966506769798" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
                  data-testid="hero-cta-wa-sa"
                >
                  <FaWhatsapp size={20} />
                  تواصل عبر واتساب (السعودية)
                </a>
                <a 
                  href="https://wa.me/00201093168551" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card hover:bg-card/80 border border-border text-foreground px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 active:scale-95"
                  data-testid="hero-cta-wa-eg"
                >
                  <FaWhatsapp size={20} className="text-accent" />
                  واتساب (مصر)
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex-1 relative max-w-md w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl transform rotate-6 scale-105 -z-10 blur-xl"></div>
              <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10"></div>
                <img 
                  src="/hany-younis.png" 
                  alt="هاني يونس - Graphira Design" 
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <h3 className="text-2xl font-bold text-white mb-1">هاني يونس</h3>
                  <p className="text-white/80 font-medium">مؤسس Graphira Design</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">خدماتنا الإبداعية</h2>
            <p className="text-lg text-muted-foreground">نقدم حلولاً تصميمية متكاملة للارتقاء بعلامتك التجارية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link 
                  href={service.href}
                  className="group flex flex-col h-full bg-background border border-border rounded-2xl p-8 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                >
                  <div className="text-4xl mb-6 bg-card w-16 h-16 rounded-xl flex items-center justify-center border border-border group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-1 leading-relaxed">{service.desc}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-accent transition-colors mt-auto">
                    <span>استعرض الأعمال</span>
                    <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">أعمال مختارة</h2>
              <p className="text-lg text-muted-foreground">نماذج من أعمالنا التي نفخر بها</p>
            </div>
            <Link 
              href="/logo-identity"
              className="inline-flex items-center gap-2 border border-border bg-card hover:bg-card/80 px-6 py-3 rounded-full font-medium transition-colors"
            >
              عرض كل الأعمال
              <FaArrowLeft />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentWorks.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4 bg-card border border-border">
                  <img 
                    src={work.thumbnail} 
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-primary font-medium text-sm mb-2 block">{work.tags?.[0]}</span>
                      <h3 className="text-xl font-bold text-white">{work.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Text Section */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">خدمات التصميم والبراندنج في السعودية والخليج</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Graphira Design بقيادة هاني يونس تقدّم حلول تصميم احترافية للشركات في السعودية ودول الخليج، بدءًا من تصميم شعار وهوية بصرية متكاملة، مرورًا بتصميمات السوشيال ميديا والإعلانات الرقمية، وصولًا إلى موشن جرافيك وفيديوهات إعلانية تساعد على رفع التفاعل. كما نقدم خدمات براندنج شامل وتصميم مواقع متجاوبة تناسب الشركات والمتاجر الإلكترونية. تواصل معنا الآن للحصول على عرض مخصص.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-black mb-6">جاهز للبدء بمشروعك؟</h2>
          <p className="text-xl text-muted-foreground mb-10">دعنا نتعاون لبناء علامة تجارية قوية ومؤثرة.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/00966506769798" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-bold transition-all hover:scale-105 shadow-lg"
            >
              <FaWhatsapp size={20} />
              تواصل معنا الآن
            </a>
            <a 
              href="mailto:hanyyounis21@gmail.com" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-background hover:bg-card border border-border text-foreground px-8 py-4 rounded-lg font-bold transition-colors"
            >
              <FaEnvelope size={20} className="text-primary" />
              أرسل بريد إلكتروني
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}