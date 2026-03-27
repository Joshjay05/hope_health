"use client";

import { useEffect, useRef } from "react";

interface GradientFlowTextProps {
  text: string;
  className?: string;
}

export default function GradientFlowText({
  text,
  className = "",
}: GradientFlowTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const style = document.createElement("style");
    style.textContent = `
      @keyframes gradient-flow {
        0% {
          background-position: 0% 50%;
        }
        100% {
          background-position: 200% 50%;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <span
      ref={textRef}
      className={`
        inline-block
        bg-gradient-to-r 
        from-teal-400 
        via-cyan-300 
        to-teal-400
        bg-[length:200%_100%]
        bg-clip-text 
        text-transparent
        ${className}
      `}
      style={{
        animation: "gradient-flow 3s linear infinite",
      }}
    >
      {text}
    </span>
  );
}
