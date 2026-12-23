import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToId } from "@/lib/scroll";
import { NAV } from "./data";
import { Logo, MagneticLink } from "./primitives";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div
          className={cn(
            "relative mx-auto flex max-w-[1600px] items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-6",
            scrolled || open
              ? "border-border bg-background/75 backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#home" onClick={go("home")} aria-label="OZE Technologies home">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                  active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground/8 ring-1 ring-border"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <MagneticLink to="contact" className="hidden sm:inline-flex" onNavigate={() => setOpen(false)}>
              Start a project
            </MagneticLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-10 place-items-center rounded-full border border-border bg-surface/60 text-foreground lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={cn(
              "absolute inset-x-8 -bottom-px h-px origin-left bg-linear-to-r from-primary to-primary-glow transition-opacity",
              scrolled ? "opacity-100" : "opacity-0",
            )}
          />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}
                  className="flex items-baseline justify-between border-b border-border py-4"
                >
                  <span
                    className={cn(
                      "font-display-x text-4xl",
                      active === item.id ? "text-accent-gradient" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="eyebrow">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <MagneticLink to="contact" className="self-start" onNavigate={() => setOpen(false)}>
              Start a project
            </MagneticLink>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
