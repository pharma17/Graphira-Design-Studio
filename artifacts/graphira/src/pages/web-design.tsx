import { Layout } from "@/components/layout/Layout";
import { webDesignProjects } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function WebDesign() {
  return (
    <Layout>
      <SEO 
        title="تصميم مواقع | Graphira Design" 
        description="واجهات مستخدم احترافية ومواقع إلكترونية سريعة ومتجاوبة."
      />

      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            تصميم واجهات ومواقع إلكترونية
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            نصمم تجارب مستخدم مميزة (UI/UX) ومواقع متجاوبة تعكس احترافية عملك وتحقق أهدافك الرقمية.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {webDesignProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-background rounded-2xl border border-border p-2 mb-6">
                  {/* Browser mockup top bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card/50 rounded-t-xl">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
                      <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                    </div>
                    <div className="flex-1 text-center bg-background border border-border mx-4 rounded text-xs py-1 text-muted-foreground font-mono truncate px-2">
                      {project.externalLink?.replace('https://', '') || 'website.com'}
                    </div>
                  </div>
                  {/* Screenshot */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-b-xl border-t-0 bg-muted">
                    <img 
                      src={project.thumbnail} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-4"
                    />
                  </div>
                </div>
                
                <div className="px-2">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    {project.externalLink && (
                      <a 
                        href={project.externalLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                        title="زيارة الموقع"
                      >
                        <FaArrowUpRightFromSquare size={16} />
                      </a>
                    )}
                  </div>
                  <p className="text-muted-foreground line-clamp-2 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map(tag => (
                      <span key={tag} className="bg-card border border-border px-3 py-1 rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}