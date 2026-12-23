import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { MagneticLink } from "./primitives";

const HeroScene = lazy(() => import("./hero-scene"));

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-20 grid-lines [mask-image:radial-gradient(ellipse_at_60%_40%,#000_10%,transparent_70%)]" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[38%] -z-20 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[140px] lg:left-[68%]"
      />
      <div className="absolute inset-0 -z-10">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ClientOnly>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background via-background/70 to-transparent" />

      <div className="mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <p className="eyebrow hero-fade mb-6 flex items-center gap-3" style={delay(0.2)}>
          <span className="size-1.5 rounded-full bg-primary-glow [animation:pulse-soft_2s_ease-in-out_infinite]" />
          Software engineering studio
        </p>
        <h1 className="font-display-x text-[clamp(2.7rem,9.4vw,10.5rem)]">
          <span className="line-mask">
            <span className="hero-rise text-metal" style={delay(0.35)}>
              We engineer
            </span>
          </span>
          <span className="line-mask">
            <span className="hero-rise" style={delay(0.5)}>
              <span className="text-metal">What&rsquo;s </span>
              <span className="text-accent-gradient">next.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="hero-fade max-w-xl text-base leading-relaxed text-silver md:text-lg" style={delay(0.9)}>
            We transform ambitious ideas into powerful digital products through intelligent
            engineering, innovative design, and modern technology.
          </p>
          <div className="hero-fade flex flex-wrap items-center gap-3" style={delay(1.05)}>
            <MagneticLink to="contact">Let&rsquo;s build something</MagneticLink>
            <MagneticLink to="work" variant="ghost">
              Explore our work
            </MagneticLink>
          </div>
        </div>

        <div className="hero-fade mt-10 flex items-center justify-between border-t border-border pt-5 md:mt-14" style={delay(1.3)}>
          <span className="eyebrow hidden sm:block">Custom software · Web · Mobile · AI · SaaS</span>
          <a
            href="#intro"
            className="eyebrow flex items-center gap-3 text-foreground"
            aria-label="Scroll to introduction"
          >
            Scroll
            <span className="relative block h-9 w-px overflow-hidden bg-border">
              <span className="absolute inset-x-0 top-0 h-1/3 bg-primary-glow [animation:scroll-dot_1.8s_cubic-bezier(0.6,0,0.2,1)_infinite]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
