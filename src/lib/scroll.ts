/**
 * Smooth scroll utility for anchor links
 */
export const smoothScrollToSection = (sectionId: string) => {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = () => {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * Check if device is mobile
 */
export const isMobile = () => {
  return typeof window !== "undefined" && window.innerWidth < 768;
};
