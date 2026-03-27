"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCardProps } from "@/types";

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  hover = true,
  gradient = "",
}) => {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }
          : {}
      }
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={`
        relative
        bg-white/80 
        backdrop-blur-xl 
        rounded-3xl 
        p-8 
        shadow-2xl 
        border 
        border-white/20
        ${gradient ? `bg-gradient-to-br ${gradient}` : ""}
        ${className}
      `}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">{children}</div>

      {/* Glass reflection effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </motion.div>
  );
};

export default GlassCard;
