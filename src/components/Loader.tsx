import { motion } from 'motion/react';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-bg-main">
      <div className="flex flex-col items-center">
        <motion.div
          className="w-16 h-16 border-4 border-slate-100 border-t-accent rounded-full mb-6"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <h1 className="text-2xl font-heading font-bold text-text-main">Signature</h1>
        </motion.div>
      </div>
    </div>
  );
}
