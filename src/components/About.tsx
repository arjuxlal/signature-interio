import { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'motion/react';

interface CounterProps {
  value: number;
  suffix?: string;
}

function Counter({ value, suffix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return (
    <span>
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 250, suffix: '+', label: 'Happy Clients' },
  { value: 50, suffix: '+', label: 'Design Awards' }
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-main relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] lg:h-[600px] w-full"
          >
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80" 
                alt="Bright Modern Interior" 
                className="w-full h-full object-cover rounded-3xl hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Stats Card Overlay */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white p-6 md:p-8 rounded-3xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] grid grid-cols-3 gap-6 md:gap-8 border border-slate-50">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-accent mb-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[10px] md:text-xs font-medium text-text-muted uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 lg:pl-12 pt-12 lg:pt-0"
          >
            <span className="pill-badge self-start">About Us</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-[1.2] text-text-main pb-2">
              We design spaces that <span className="text-accent block">make life simpler.</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              At Signature Interio, we believe good design is invisible. It’s not just about how a space looks, but how it functions and feels. Based in Kerala, we bring a fresh, modern perspective to traditional and contemporary homes.
            </p>
            <p className="text-text-muted leading-relaxed">
              Our team of expert designers and craftsmen work passionately to turn your vision into a stunning reality. We handle everything from concept to completion, ensuring a stress-free experience and a home you'll love forever.
            </p>
            
            <div className="pt-4">
               <a href="#services" className="font-semibold text-accent hover:text-accent-hover inline-flex items-center transition-colors">
                 Explore our services
                 <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
               </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
