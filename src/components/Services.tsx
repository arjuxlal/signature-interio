import { motion } from 'motion/react';
import { Home, Briefcase, LampDesk, Paintbrush } from 'lucide-react';

const services = [
  {
    icon: <Home size={32} strokeWidth={1.5} />,
    title: "Residential Interios",
    description: "Creating bright, airy, and highly functional homes tailored to your modern lifestyle."
  },
  {
    icon: <Briefcase size={32} strokeWidth={1.5} />,
    title: "Commercial Spaces",
    description: "Designing productive and visually stunning workspaces that reflect your brand identity."
  },
  {
    icon: <LampDesk size={32} strokeWidth={1.5} />,
    title: "Custom Furniture",
    description: "Handcrafted, bespoke furniture pieces that perfectly fit your space and aesthetic."
  },
  {
    icon: <Paintbrush size={32} strokeWidth={1.5} />,
    title: "Turnkey Execution",
    description: "Stress-free, end-to-end project management from the first concept to the final handover."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 80, 
    x: -20,
    scale: 0.85,
    rotateX: 45,
    rotateY: -15,
    filter: "blur(8px)"
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    x: 0,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    filter: "blur(0px)",
    transition: { 
      type: "spring", 
      stiffness: 60, 
      damping: 14,
      mass: 1.2,
      restDelta: 0.001
    } 
  }
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-bg-alt relative overflow-hidden">
      {/* Abstract Background Shapes for Modern Aesthetic */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-accent/5 to-transparent -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16 md:mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pill-badge"
          >
            What We Do
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-heading font-bold text-text-main tracking-tight mt-4"
          >
            Complete interior <span className="text-accent italic font-light">solutions.</span>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ perspective: 1200 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                rotateX: 5,
                rotateY: -5,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="modern-card p-8 md:p-10 group flex flex-col items-start relative overflow-hidden bg-white/70 backdrop-blur-xl border border-white hover:border-accent/30 hover:shadow-[0_30px_60px_rgb(59,130,246,0.15)] transition-colors duration-500 z-10 rounded-[2rem]"
            >
              {/* Decorative background glow that appears on hover */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-accent/20 via-cyan-400/20 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000 opacity-0 group-hover:opacity-100 -z-10"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 text-accent flex items-center justify-center mb-8 relative z-10 group-hover:bg-accent group-hover:text-white group-hover:border-accent group-hover:shadow-xl group-hover:shadow-accent/30 group-hover:-rotate-6 transition-all duration-500 ease-[0.23,1,0.32,1]">
                {service.icon}
              </div>
              <h3 className="text-2xl font-heading font-bold text-text-main mb-4 relative z-10 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-text-muted leading-relaxed relative z-10 group-hover:text-slate-700 transition-colors duration-300">
                {service.description}
              </p>
              
              {/* Expanding accent line on hover */}
              <div className="h-1 w-0 bg-gradient-to-r from-accent to-cyan-400 rounded-full mt-8 group-hover:w-16 transition-all duration-700 ease-[0.16,1,0.3,1] relative z-10"></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
