import { Layout } from "@/components/layout/Layout";
import { brandingProjects } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";

export default function Branding() {
  return (
    <Layout>
      <SEO 
        title="براندنج متكامل | Graphira Design" 
        description="خدمات البراندنج وبناء العلامات التجارية للشركات لضمان التفرد والتأثير في السوق."
      />

      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            بناء العلامة التجارية (براندنج)
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            نعمل على بناء استراتيجيات وعلامات تجارية متكاملة تساعد الشركات على البروز والتواصل الفعال مع جمهورها المستهدف.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {brandingProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: (index % 2) * 0.1, duration: 0.5 }}
                className="bg-background rounded-3xl border border-border overflow-hidden group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 right-6 left-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags?.map(tag => (
                        <span key={tag} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}