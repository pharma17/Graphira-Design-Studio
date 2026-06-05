import { Layout } from "@/components/layout/Layout";
import { motionWorks } from "@/data/portfolio";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaPlay, FaXmark } from "react-icons/fa6";

export default function Motion() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <Layout>
      <SEO 
        title="موشن جرافيك | Graphira Design" 
        description="فيديوهات موشن جرافيك إبداعية لشرح خدماتك وتسويق منتجاتك باحترافية."
      />

      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            موشن جرافيك
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            نحول الأفكار المعقدة إلى رسائل مرئية بسيطة وممتعة من خلال فيديوهات الموشن جرافيك عالية الجودة.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {motionWorks.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-background rounded-2xl border border-border overflow-hidden flex flex-col group cursor-pointer"
                onClick={() => setSelectedVideo(project.videoUrl || null)}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center pl-1 group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                      <FaPlay size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedVideo(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors bg-card/50 p-2 rounded-full backdrop-blur-md z-10"
              onClick={() => setSelectedVideo(null)}
            >
              <FaXmark size={24} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-5xl bg-black rounded-2xl overflow-hidden border border-border shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedVideo.endsWith(".gif") ? (
                <img
                  src={selectedVideo}
                  alt="موشن جرافيك"
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              ) : (
                <div className="aspect-[16/9]">
                  {selectedVideo.includes("youtube.com") || selectedVideo.includes("youtu.be") ? (
                    <iframe
                      src={selectedVideo}
                      className="w-full h-full"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={selectedVideo}
                      controls
                      autoPlay
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}