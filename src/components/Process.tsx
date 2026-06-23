import { motion } from 'motion/react';
import { MessageSquare, PenTool, Box, Hammer, Key } from 'lucide-react';

const steps = [
  { num: '01', title: 'Consultation', desc: 'Understanding your vision, requirements, and spatial identity.', icon: <MessageSquare strokeWidth={1.5} size={28} /> },
  { num: '02', title: 'Design Concept', desc: 'Creating mood boards, layouts, and initial conceptual directions.', icon: <PenTool strokeWidth={1.5} size={28} /> },
  { num: '03', title: '3D Visualization', desc: 'Photorealistic renderings allowing you to walk through your future space.', icon: <Box strokeWidth={1.5} size={28} /> },
  { num: '04', title: 'Execution', desc: 'Precision craftsmanship and meticulous on-site project management.', icon: <Hammer strokeWidth={1.5} size={28} /> },
  { num: '05', title: 'Handover', desc: 'The final reveal of your beautifully transformed, ready-to-live space.', icon: <Key strokeWidth={1.5} size={28} /> }
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative blurred background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-20 lg:mb-28">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pill-badge"
          >
            Our Approach
          </motion.span>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-main mb-6 tracking-tight"
          >
            The Journey to <span className="text-accent italic font-light">Perfection.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg lg:text-xl"
          >
            A seamless, transparent, and collaborative roadmap from the first blank canvas to the final architectural masterpiece.
          </motion.p>
        </div>

        <div className="relative mt-12">
          {/* Horizontal Line connecting nodes (Desktop) */}
          <div className="hidden lg:block absolute top-[48px] left-[10%] right-[10%] h-1 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-cyan-400"
            />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.3, type: "spring", stiffness: 80 }}
                className="relative flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center group cursor-default"
              >
                {/* Node */}
                <div className="relative z-10 w-20 h-20 shrink-0 lg:w-24 lg:h-24 rounded-3xl bg-white shadow-[0_10px_30px_rgb(0,0,0,0.06)] border-2 border-slate-50 flex items-center justify-center mb-0 lg:mb-10 mr-8 lg:mr-0 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 group-hover:border-accent/50 group-hover:shadow-[0_20px_40px_rgb(59,130,246,0.15)]">
                  {/* Inner Glow */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  
                  <div className="flex flex-col items-center justify-center text-text-muted group-hover:text-accent transition-colors duration-500">
                    <span className="mb-1 transform group-hover:scale-110 transition-transform duration-300 ease-out">{step.icon}</span>
                    <span className="font-heading font-bold text-xs tracking-widest">{step.num}</span>
                  </div>
                  
                  {/* Ping effect on appear */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1.5, opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.3 + 0.3 }}
                    className="absolute inset-0 rounded-3xl border-2 border-accent/50 -z-20"
                  />
                </div>

                <div className="pt-2 lg:pt-0">
                  <h3 className="text-xl font-bold text-text-main mb-3 lg:mb-4 group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed max-w-[220px] mx-auto lg:mx-0 lg:text-center shrink group-hover:text-slate-600 transition-colors duration-300">
                    {step.desc}
                  </p>
                </div>
                
                {/* Vertical Line connecting nodes (Mobile) */}
                {index !== steps.length - 1 && (
                  <div className="lg:hidden absolute top-24 left-[38px] w-[2px] h-[calc(100%+1rem)] bg-slate-100 -z-10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ height: "0%" }}
                      whileInView={{ height: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.3 + 0.2 }}
                      className="absolute top-0 left-0 w-full bg-gradient-to-b from-accent to-cyan-400"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
