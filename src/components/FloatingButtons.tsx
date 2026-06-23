import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingButtons() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4"
    >
      <a
        href="https://wa.me/919876543210" // Replace with actual number
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 relative group"
      >
        <MessageCircle size={28} />
        {/* Glow effect */}
        <span className="absolute inset-0 bg-[#25D366] rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity"></span>
      </a>
    </motion.div>
  );
}
