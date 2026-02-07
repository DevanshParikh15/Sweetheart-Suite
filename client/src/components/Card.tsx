import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className = "", delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.5, 
        ease: "easeOut",
        delay 
      }}
      className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-primary/5 border border-white p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}
