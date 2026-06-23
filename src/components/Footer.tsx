export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="flex flex-col mb-8 md:mb-0 items-center md:items-start group cursor-pointer">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-accent transition-colors duration-300">
                <span className="text-white font-heading font-bold text-2xl leading-none">S</span>
              </div>
              <div className="flex flex-col mt-0.5">
                <span className="font-heading text-3xl font-bold text-white leading-none mb-1 tracking-tight">
                  Signature<span className="font-light text-accent ml-1.5">Interio</span>
                </span>
                <span className="text-[10px] tracking-[0.2em] text-slate-400 uppercase font-semibold leading-none text-left">
                  Interior Design Studio
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-12 text-center md:text-left">
            <div>
              <a href="#about" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block mb-3">About Us</a>
              <a href="#portfolio" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block mb-3">Portfolio</a>
              <a href="#services" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block">Services</a>
            </div>
            <div>
              <a href="#process" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block mb-3">Our Process</a>
              <a href="#blog" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block mb-3">Journal</a>
              <a href="#contact" className="text-sm font-medium text-slate-400 hover:text-white transition-colors block">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-slate-500">
          <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Signature Interio. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
