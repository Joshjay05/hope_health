"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  pauseDuration?: number;
}

export default function TypewriterText({
  text,
  speed = 100,
  delay = 0,
  className = "",
  pauseDuration = 2000,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const animate = () => {
      if (isPaused) {
        timeout = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseDuration);
        return;
      }

      if (!isDeleting && displayedText.length < text.length) {
        // Typing
        timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, displayedText.length + 1));
        }, speed);
      } else if (!isDeleting && displayedText.length === text.length) {
        setIsPaused(true);
      } else if (isDeleting && displayedText.length > 0) {
        // Deleting
        timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, displayedText.length - 1));
        }, speed / 2);
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
      }
    };

    const initialTimeout = setTimeout(animate, delay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(initialTimeout);
    };
  }, [displayedText, isDeleting, isPaused, text, speed, delay, pauseDuration]);

  return (
    <span className={className}>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
}
