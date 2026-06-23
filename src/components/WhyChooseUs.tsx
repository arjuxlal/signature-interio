import { motion } from 'motion/react';
import { ShieldCheck, Award, Users, HandHeart } from 'lucide-react';

const reasons = [
  {
    icon: <Award size={28} strokeWidth={2} />,
    title: "Award-Winning",
    desc: "Recognized for innovative design and architectural excellence."
  },
  {
    icon: <Users size={28} strokeWidth={2} />,
    title: "Expert Team",
    desc: "A dedicated group of passionate architects and modern interior designers."
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={2} />,
    title: "Premium Quality",
    desc: "We source only the finest materials globally to ensure longevity."
  },
  {
    icon: <HandHeart size={28} strokeWidth={2} />,
    title: "Client-Centric",
    desc: "Your lifestyle and preferences dictate our design perfectly."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3"
          >
            <span className="pill-badge">Why Us</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-main leading-tight mb-6">
              Designed for <br className="hidden lg:block" /> your life.
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              We don't just build interiors; we curate lifestyles. Our commitment to excellence, transparency, and innovation sets us apart as a premier interior design studio.
            </p>
            <a href="#contact" className="btn-primary inline-flex">
              Start Your Project
            </a>
          </motion.div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="modern-card p-8 group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-500"></div>
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-text-main mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                   {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-text-main mb-2 relative z-10">{reason.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed relative z-10">{reason.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
