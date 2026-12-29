"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const value = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
      setProgress(value);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/[0.04]"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#4B8DFF] via-[#8A5CFF] to-[#4B8DFF]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
