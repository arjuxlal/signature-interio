import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "Signature Interio transformed our empty villa into a warm, luxurious home. Their attention to detail and material selection is unparalleled.",
    author: "Rahul Krishnan",
    role: "Homeowner, Kochi",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80"
  },
  {
    text: "They understood our corporate identity perfectly. The new office space has significantly boosted team morale and leaves a lasting impression.",
    author: "Meera Menon",
    role: "CEO, TechNova",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80"
  },
  {
    text: "From 3D visualization to final handover, the process was seamless. The outcome exceeded our expectations, delivering true modern luxury.",
    author: "Dr. Anand Varma",
    role: "Homeowner, Trivandrum",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((current) => (current + 1) % testimonials.length);
  const prev = () => setCurrentIndex((current) => (current - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute -bottom-64 -right-64 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-400/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center relative z-10">
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-5 py-2 rounded-full bg-white/5 text-slate-300 border border-white/10 text-sm font-semibold inline-block mb-12 backdrop-blur-md shadow-lg"
        >
          Client Stories
        </motion.span>

        <div className="relative max-w-4xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-16 lg:p-20 shadow-2xl">
          <Quote size={120} className="absolute top-8 left-8 text-white/5 -rotate-12 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
              className="relative z-10"
            >
              <div className="flex justify-center space-x-1.5 mb-8">
                {[...Array(5)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Star size={20} className="fill-accent text-accent" />
                  </motion.div>
                ))}
              </div>
              
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-medium leading-relaxed text-white mb-12 drop-shadow-sm">
                "{testimonials[currentIndex].text}"
              </h3>
              
              <div className="flex items-center justify-center space-x-5">
                <div className="text-center">
                  <div className="text-white font-bold text-lg md:text-xl tracking-wide">{testimonials[currentIndex].author}</div>
                  <div className="text-slate-400 text-sm font-medium tracking-wider uppercase mt-1">{testimonials[currentIndex].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Desktop Navigation Arrows */}
          <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between -mx-8 pointer-events-none z-20">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:scale-110 transition-all duration-300 pointer-events-auto group"
            >
              <ChevronLeft size={24} className="relative -ml-0.5 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:scale-110 transition-all duration-300 pointer-events-auto group"
            >
              <ChevronRight size={24} className="relative -mr-0.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation & Dot Indicators */}
        <div className="flex items-center justify-center space-x-4 md:space-x-3 mt-10 md:mt-12">
          {/* Mobile Prev */}
          <button 
            onClick={prev}
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-colors"
          >
            <ChevronLeft size={20} className="relative -ml-0.5" />
          </button>

          <div className="flex space-x-2.5">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-500 ease-out ${
                  idx === currentIndex ? 'w-8 md:w-10 bg-accent shadow-[0_0_10px_rgba(59,130,246,0.8)]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Mobile Next */}
          <button 
            onClick={next}
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent transition-colors"
          >
            <ChevronRight size={20} className="relative -mr-0.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
