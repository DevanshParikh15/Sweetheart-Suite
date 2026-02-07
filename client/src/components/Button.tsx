import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline";
}

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary/90",
    secondary: "bg-white text-primary shadow-md hover:bg-pink-50",
    outline: "border-2 border-primary text-primary hover:bg-primary/5",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        px-8 py-4 rounded-2xl font-bold text-lg 
        transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} 
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
}
