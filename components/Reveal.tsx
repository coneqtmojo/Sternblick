"use client";

import { useEffect } from "react";

export default function Reveal() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      "[data-reveal], section > h2, section > h3, .reveal-on-scroll"
    );
    targets.forEach((t) => t.classList.add("reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return null;
}
