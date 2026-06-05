import { Layout } from "@/components/layout/Layout";
import { logoIdentityProjects } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import NotFound from "./not-found";

export default function LogoIdentityDetails() {
  const { slug } = useParams();
  const project = logoIdentityProjects.find(p => p.slug === slug);

  if (!project) {
    return <NotFound />;
  }

  return (
    <Layout>
      <SEO 
        title={`${project.title} | Graphira Design`} 
        description={project.description}
      />

      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/logo-identity" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <FaArrowRight />
            العودة إلى أعمال الهوية البصرية
          </Link>
          
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black mb-6"
            >
              {project.title}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {project.tags?.map(tag => (
                <span key={tag} className="bg-card border border-border px-3 py-1 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              {project.description}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {project.images?.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl overflow-hidden border border-border ${index === 0 ? 'md:col-span-2' : ''}`}
              >
                <img src={img} alt={`${project.title} - صورة ${index + 1}`} className="w-full h-auto object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}