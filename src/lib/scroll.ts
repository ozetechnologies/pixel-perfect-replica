import type Lenis from "lenis";

// The smooth-scroll instance, set in the browser by SiteMotion. Null on the server and for reduced motion.
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.5 });
  else el.scrollIntoView({ behavior: "smooth" });
}
