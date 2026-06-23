import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';

const categories = ['All', 'Residential', 'Commercial', 'Hospitality'];

const projects = [
  { id: 1, category: 'Residential', title: 'The Malabar Villa', location: 'Kochi', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80' },
  { id: 2, category: 'Commercial', title: 'Tech Hub Office', location: 'Trivandrum', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80' },
  { id: 3, category: 'Hospitality', title: 'Ayurvedic Retreat', location: 'Wayanad', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80' },
  { id: 4, category: 'Residential', title: 'Urban Penthouse', location: 'Calicut', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80' },
  { id: 5, category: 'Commercial', title: 'Boutique Store', location: 'Kochi', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80' },
  { id: 6, category: 'Residential', title: 'Heritage Modern', location: 'Thrissur', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80' }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-bg-main relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pill-badge"
            >
              Masterpieces
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-heading font-bold text-text-main leading-tight"
            >
              Selected Works
            </motion.h2>
          </div>
          
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="flex overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 md:flex-wrap gap-3"
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Inject a style tag to hide scrollbar for webkit browsers since tailwind doesn't have it natively */}
            <style>{`
              .flex::-webkit-scrollbar { display: none; }
            `}</style>
            
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-300 shrink-0 ${
                  activeCategory === cat 
                    ? 'bg-text-main text-white shadow-md' 
                    : 'bg-white border border-slate-200 text-text-muted hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          layout 
          className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-10 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative w-[85vw] sm:w-[60vw] md:w-auto shrink-0 snap-center aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                onClick={() => setSelectedImage(project.image)}
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-block bg-white/20 backdrop-blur-xl border border-white/20 px-4 py-1.5 rounded-full text-white text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {project.category}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-heading tracking-tight drop-shadow-sm">{project.title}</h3>
                  <div className="text-white/80 text-sm font-medium tracking-wide flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></span>
                    {project.location}
                  </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 text-white shadow-2xl">
                  <ZoomIn size={28} strokeWidth={1.5} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Image Viewer Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-white/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-text-main hover:text-accent transition-colors z-[100000]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={24} />
            </button>
            <img 
              src={selectedImage} 
              alt="Fullscreen view" 
              className="max-w-full max-h-full object-contain shadow-2xl rounded-xl"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
