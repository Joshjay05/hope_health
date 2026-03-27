"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { ButtonProps } from "@/types";

const GlassButton: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  icon = false,
  fullWidth = false,
  onClick,
  className = "",
  disabled = false,
}) => {
  const baseStyles =
    "font-medium transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden";

  const variants = {
    primary:
      "bg-teal-600/90 hover:bg-teal-700/90 text-white backdrop-blur-sm shadow-lg hover:shadow-xl",
    secondary:
      "bg-white/95 hover:bg-white text-[#134e4a] backdrop-blur-md shadow-lg hover:shadow-xl",
    glass:
      "bg-white/10 hover:bg-white/20 text-white backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl",
    outline:
      "border-2 border-white/40 text-white hover:bg-white/10 backdrop-blur-md shadow-lg",
    gradient:
      "bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-full",
    md: "px-6 py-3 text-base rounded-full",
    lg: "px-8 py-4 text-lg rounded-full",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${sizes[size]} 
        ${fullWidth ? "w-full" : ""} 
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
    >
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ translateX: ["-100%", "100%"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
      />

      <span className="relative z-10">{children}</span>

      {icon && !disabled && (
        <ArrowRight
          size={18}
          className="relative z-10 group-hover:translate-x-1 transition-transform duration-300"
        />
      )}

      {disabled && <Loader2 size={18} className="relative z-10 animate-spin" />}
    </motion.button>
  );
};

export default GlassButton;
