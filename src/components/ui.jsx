import { motion } from 'framer-motion';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary:
      'bg-secondary text-primary hover:bg-white hover:text-primary shadow-[0_0_15px_rgba(0,255,136,0.4)]',
    secondary:
      'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-primary shadow-[0_0_10px_rgba(0,180,216,0.2)]',
    ghost: 'bg-transparent text-gray-300 hover:text-white hover:bg-white/10',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 cursor-pointer ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function GlassCard({ children, className = '', ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
