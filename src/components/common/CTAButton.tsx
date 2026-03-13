"use client";

import { motion } from "framer-motion";

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  size?: "md" | "lg" | "xl";
  variant?: "cta" | "outline";
  fullWidth?: boolean;
  className?: string;
}

const sizeStyles = {
  md: "px-8 py-3 text-base",
  lg: "px-10 py-4 text-lg",
  xl: "px-12 py-5 text-xl",
};

const variantStyles = {
  cta: "btn-cta",
  outline:
    "bg-white text-[var(--color-primary)] font-bold rounded-full border-2 border-white shadow-lg hover:shadow-xl transition-all duration-200",
};

export default function CTAButton({
  children,
  href = "#contact",
  size = "lg",
  variant = "cta",
  fullWidth = false,
  className = "",
}: CTAButtonProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-center ${variantStyles[variant]} ${sizeStyles[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      {children}
    </motion.a>
  );
}
