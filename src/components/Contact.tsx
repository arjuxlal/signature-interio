import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry. Our team will contact you shortly.");
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="pill-badge">Connect</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-main mb-8 leading-tight">
              Let's create something <span className="text-accent italic">extraordinary.</span>
            </h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4 modern-card p-6 bg-white border-none shadow-sm">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                  <MapPin size={24} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wider text-text-main mb-1">Studio</h4>
                  <p className="text-text-muted text-sm leading-relaxed">
                    Signature Interio Headquarters<br />
                    M.G Road, Ernakulam<br />
                    Kerala, India - 682016
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 modern-card p-6 bg-white border-none shadow-sm">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                  <Phone size={24} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wider text-text-main mb-1">Direct</h4>
                  <p className="text-text-muted text-sm leading-relaxed">+91 98765 43210</p>
                  <p className="text-text-muted text-sm leading-relaxed">+91 484 2345678</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 modern-card p-6 bg-white border-none shadow-sm">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                  <Mail size={24} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wider text-text-main mb-1">Digital</h4>
                  <p className="text-text-muted text-sm leading-relaxed">hello@signatureinterio.com</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-text-main mb-4">Follow Our Work</h4>
              <div className="flex space-x-3">
                <a href="#" className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-muted hover:border-accent hover:text-accent hover:shadow-md transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-muted hover:border-accent hover:text-accent hover:shadow-md transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-muted hover:border-accent hover:text-accent hover:shadow-md transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="modern-card p-8 md:p-10 shadow-[0_10px_40px_rgb(0,0,0,0.06)]"
          >
            <h3 className="text-3xl font-heading font-bold text-text-main mb-8">Book a Consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-text-main mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-main mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text-main mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-main mb-2">Project Details</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Tell us about your space and what you're looking for..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-text-main focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full btn-primary py-4 text-base shadow-lg shadow-accent/25"
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
