"use client";

interface ShimmerTextProps {
  text: string;
  className?: string;
}

export default function ShimmerText({
  text,
  className = "",
}: ShimmerTextProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span
        className="
          inline-block
          bg-gradient-to-r 
          from-teal-600 
          via-cyan-400 
          to-teal-600
          bg-[length:200%_100%]
          bg-clip-text 
          text-transparent
          animate-shimmer
        "
      >
        {text}
      </span>
    </span>
  );
}
