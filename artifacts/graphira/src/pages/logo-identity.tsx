import { Layout } from "@/components/layout/Layout";
import { FAQSection } from "@/components/FAQSection";
import { logoIdentityProjects } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function LogoIdentity() {
  return (
    <Layout>
      <SEO 
        title="تصميم شعار وهوية بصرية | Graphira Design" 
        description="خدمات تصميم الشعار والهوية البصرية المتكاملة للشركات في السعودية والخليج."
      />
      
      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            تصميم شعار وهوية بصرية
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            نصنع لك هوية بصرية قوية تعبر عن شخصية علامتك التجارية وتميزك عن المنافسين، بدءاً من الشعار وصولاً إلى كافة التطبيقات.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {logoIdentityProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-background rounded-2xl border border-border overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2 flex-1">{project.description}</p>
                  <Link 
                    href={`/logo-identity/${project.slug}`}
                    className="inline-block text-center w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground font-semibold py-3 rounded-lg transition-colors"
                  >
                    عرض التفاصيل
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
    </Layout>
  );
}