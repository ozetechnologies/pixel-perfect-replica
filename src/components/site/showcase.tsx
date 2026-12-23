import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eyebrow, Headline, Tilt } from "./primitives";
import {
  AiMock,
  BookingMock,
  BrowserFrame,
  BusinessMock,
  CommerceMock,
  EducationMock,
  EnterpriseMock,
  MobileMock,
  PhoneFrame,
  SaasMock,
} from "./mockups";

const CONCEPTS: { title: string; text: string; tags: string[]; visual: ReactNode; phone?: boolean }[] = [
  {
    title: "Enterprise management systems",
    text: "Approvals, records and operations in one controlled workspace.",
    tags: ["Roles", "Workflows", "Audit trail"],
    visual: (
      <BrowserFrame label="enterprise-suite">
        <EnterpriseMock />
      </BrowserFrame>
    ),
  },
  {
    title: "AI-powered applications",
    text: "Assistants that answer from your own data, with sources.",
    tags: ["LLMs", "RAG", "Agents"],
    visual: (
      <BrowserFrame label="ai-assistant">
        <AiMock />
      </BrowserFrame>
    ),
  },
  {
    title: "E-commerce platforms",
    text: "Catalogue, cart and checkout tuned for speed.",
    tags: ["Storefront", "Payments", "Inventory"],
    visual: (
      <BrowserFrame label="storefront">
        <CommerceMock />
      </BrowserFrame>
    ),
  },
  {
    title: "Mobile applications",
    text: "Polished iOS and Android experiences.",
    tags: ["Flutter", "React Native"],
    phone: true,
    visual: (
      <PhoneFrame className="mx-auto w-[26%]">
        <MobileMock />
      </PhoneFrame>
    ),
  },
  {
    title: "Booking systems",
    text: "Availability, scheduling and confirmations without the back-and-forth.",
    tags: ["Calendar", "Reminders", "Payments"],
    visual: (
      <BrowserFrame label="booking-engine">
        <BookingMock />
      </BrowserFrame>
    ),
  },
  {
    title: "Business management platforms",
    text: "Pipelines, tasks and teams in a single view.",
    tags: ["CRM", "Pipeline", "Reporting"],
    visual: (
      <BrowserFrame label="business-hub">
        <BusinessMock />
      </BrowserFrame>
    ),
  },
  {
    title: "Educational applications",
    text: "Courses, progress and lessons learners return to.",
    tags: ["Courses", "Progress", "Mobile-first"],
    phone: true,
    visual: (
      <PhoneFrame className="mx-auto w-[26%]">
        <EducationMock />
      </PhoneFrame>
    ),
  },
];

export function Showcase() {
  const stage = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The featured dashboard rises out of perspective as it scrolls in.
      gsap.fromTo(
        stage.current,
        { rotateX: 28, scale: 0.86, y: 80, opacity: 0.4 },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: stage.current, start: "top 95%", end: "top 30%", scrub: 0.6 },
        },
      );
    });
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current;
      if (!el) return;
      const distance = () => Math.max(el.scrollWidth - window.innerWidth, 0);
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fill.current) fill.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-40">
        <Eyebrow>What we build</Eyebrow>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <Headline
            lines={["From ideas to", "digital reality."]}
            className="text-metal text-[clamp(1.7rem,5.8vw,6.5rem)]"
          />
          <p data-reveal className="text-sm leading-relaxed text-muted-foreground">
            The interfaces below are concept demonstrations of the kinds of products we engineer —
            illustrative designs, not client work.
          </p>
        </div>

        <div className="relative mt-16 [perspective:1600px] md:mt-24">
          <div aria-hidden className="absolute inset-x-[10%] top-1/4 -z-0 h-1/2 rounded-full bg-primary/30 blur-[120px]" />
          <div ref={stage} className="relative mx-auto max-w-6xl origin-bottom">
            <Tilt max={3} className="rounded-xl">
              <BrowserFrame label="saas-analytics">
                <SaasMock />
              </BrowserFrame>
            </Tilt>
            <div data-parallax="18" className="absolute -bottom-10 right-2 w-[24%] min-w-24 md:-right-6 md:w-[19%]">
              <PhoneFrame>
                <MobileMock />
              </PhoneFrame>
            </div>
          </div>
          <div data-reveal className="mx-auto mt-16 flex max-w-6xl flex-wrap items-baseline justify-between gap-3 border-t border-border pt-5">
            <h3 className="font-display text-xl font-bold [font-stretch:115%] md:text-2xl">SaaS dashboards</h3>
            <p className="eyebrow">Concept 01 · Analytics · Billing · Multi-tenant</p>
          </div>
        </div>
      </div>

      <div ref={pin} className="overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center">
        <div className="no-scrollbar overflow-x-auto py-16 lg:overflow-visible lg:py-0">
          <div ref={track} className="flex w-max snap-x gap-5 px-5 md:gap-8 md:px-10 lg:snap-none">
            <div className="hidden w-[26vw] shrink-0 flex-col justify-center lg:flex">
              <p className="eyebrow">Seven more concepts</p>
              <p className="mt-4 font-display text-4xl font-bold leading-none [font-stretch:115%]">
                Keep scrolling <span className="text-accent-gradient">→</span>
              </p>
            </div>
            {CONCEPTS.map((c, i) => (
              <article key={c.title} className="w-[84vw] shrink-0 snap-center sm:w-[520px] lg:w-[620px]">
                <Tilt max={5} className="flex aspect-[16/11] items-center rounded-2xl panel p-4 md:p-6">
                  <div className="w-full">{c.visual}</div>
                </Tilt>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold [font-stretch:115%] md:text-xl">{c.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{c.text}</p>
                  </div>
                  <span className="eyebrow shrink-0">Concept 0{i + 2}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] text-silver">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mx-5 mb-10 hidden h-px bg-border md:mx-10 lg:mt-12 lg:block">
          <span ref={fill} className="block h-full origin-left scale-x-0 bg-linear-to-r from-primary to-primary-glow" />
        </div>
      </div>
    </section>
  );
}
