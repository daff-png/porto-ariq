"use client";

import { useEffect, useRef } from "react";

export default function Reveal({ children }) {
  const element = useRef(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={element} className="reveal">
      {children}
    </div>
  );
}
