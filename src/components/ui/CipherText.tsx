"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "01_/#+<>[]*";

interface CipherTextProps {
  text: string;
  className?: string;
  speed?: number;
}

/**
 * Minimal scramble / cipher decode typography effect triggered on hover.
 */
export function CipherText({ text, className = "", speed = 28 }: CipherTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scramble = useCallback(() => {
    stop();
    let iteration = 0;
    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        stop();
        setDisplay(text);
      }
    }, speed);
  }, [speed, stop, text]);

  useEffect(() => {
    return stop;
  }, [stop]);

  return (
    <span onMouseEnter={scramble} className={className}>
      {display}
    </span>
  );
}
