import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-bg-alt">
      
      {/* Decorative Blob */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl -z-10 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-start z-10 text-left">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="pill-badge"
          >
            Award-Winning Interior Design
          </motion.div>

          <motion.h1
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-text-main mb-6 leading-[1.1]"
          >
            Design that feels like <span className="text-gradient">home.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-text-muted mb-10 leading-relaxed max-w-lg"
          >
            Transforming spaces across Kerala with modern, minimalist, and smart interior solutions that elevate your everyday living.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
          >
            <a href="#portfolio" className="btn-primary w-full sm:w-auto">
              View Our Work
              <ArrowRight size={18} className="ml-2" />
            </a>
            <a href="#process" className="btn-secondary w-full sm:w-auto group">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3 group-hover:bg-accent/10 transition-colors">
                <Play size={14} className="text-accent ml-0.5" />
              </div>
              How we work
            </a>
          </motion.div>
        </div>

        {/* Image Grid / Hero Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[500px] lg:h-[650px] w-full"
        >
          <div className="absolute top-0 right-0 w-[70%] h-[80%] rounded-[2rem] overflow-hidden shadow-2xl z-10 border border-white/50">
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80" alt="Modern Interior" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-0 w-[60%] h-[50%] rounded-[2rem] overflow-hidden shadow-xl z-20 border-4 border-white">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80" alt="Minimalist Living" className="w-full h-full object-cover" />
          </div>
          
          {/* Floating Element */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-[10%] z-30 modern-card p-4 flex items-center space-x-3 backdrop-blur-md bg-white/90"
          >
             <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">4.9</div>
             <div>
               <div className="text-sm font-bold text-text-main">Top Rated</div>
               <div className="text-xs text-text-muted">150+ Reviews</div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
