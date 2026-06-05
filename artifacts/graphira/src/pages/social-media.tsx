import { Layout } from "@/components/layout/Layout";
import { socialMediaDesigns } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaXmark } from "react-icons/fa6";

export default function SocialMedia() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Layout>
      <SEO 
        title="تصميمات سوشيال ميديا | Graphira Design" 
        description="تصاميم احترافية لشبكات التواصل الاجتماعي تعزز تفاعل الجمهور مع علامتك التجارية."
      />

      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            تصميمات سوشيال ميديا
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            نبتكر تصاميم جذابة تلفت الانتباه وتزيد من معدلات التفاعل على جميع منصات التواصل الاجتماعي.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {socialMediaDesigns.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group border border-border"
                onClick={() => setSelectedImage(project.thumbnail)}
              >
                <img 
                  src={project.thumbnail} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-white font-bold mb-2">{project.title}</span>
                  <span className="text-white/80 text-sm border border-white/30 px-3 py-1 rounded-full">تكبير</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors bg-card/50 p-2 rounded-full backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <FaXmark size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="تكبير"
              className="max-w-full max-h-[90vh] object-contain rounded-lg border border-border shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}