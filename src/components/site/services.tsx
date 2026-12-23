import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToId } from "@/lib/scroll";
import { FEATURED_SERVICES, MORE_SERVICES } from "./data";
import { Eyebrow, Headline, Tilt } from "./primitives";

const toContact = (e: React.MouseEvent) => {
  e.preventDefault();
  scrollToId("contact");
};

function Explore() {
  return (
    <a
      href="#contact"
      onClick={toContact}
      className="group/x inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-foreground"
    >
      <span className="border-b border-primary pb-0.5">Discuss this service</span>
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/x:translate-x-0.5 group-hover/x:-translate-y-0.5" />
    </a>
  );
}

function CodeVisual() {
  const lines: [string, string][] = [
    ["text-muted-foreground", "// your idea, engineered"],
    ["text-primary-glow", "const product = await oze.engineer({"],
    ["text-silver", "  idea: yourVision,"],
    ["text-silver", "  design: 'user-centered',"],
    ["text-silver", "  architecture: 'scalable',"],
    ["text-primary-glow", "});"],
    ["text-foreground", "product.launch();"],
  ];
  return (
    <div className="rounded-xl border border-border bg-background/70 p-4 font-mono text-[0.7rem] leading-relaxed md:text-xs">
      {lines.map(([cls, text], i) => (
        <div key={i} className="flex gap-4">
          <span className="w-4 text-right text-muted-foreground/50">{i + 1}</span>
          <span className={cn("whitespace-pre", cls)}>{text}</span>
        </div>
      ))}
      <span className="ml-8 inline-block h-3.5 w-1.5 bg-primary-glow [animation:caret_1s_steps(1)_infinite]" />
    </div>
  );
}

function NeuralVisual() {
  const cols = [
    [30, 70, 110],
    [15, 50, 90, 125],
    [30, 70, 110],
    [70],
  ];
  const xs = [20, 80, 140, 190];
  return (
    <svg viewBox="0 0 210 140" className="h-36 w-full">
      {cols.slice(0, -1).map((col, ci) =>
        col.map((y) =>
          (cols[ci + 1] ?? []).map((y2) => (
            <line
              key={`${ci}-${y}-${y2}`}
              x1={xs[ci]}
              y1={y}
              x2={xs[ci + 1]}
              y2={y2}
              className="stroke-primary/40 [animation:dash-flow_2s_linear_infinite]"
              strokeWidth="0.8"
              strokeDasharray="3 5"
            />
          )),
        ),
      )}
      {cols.map((col, ci) =>
        col.map((y, i) => (
          <circle
            key={`${ci}-${y}`}
            cx={xs[ci]}
            cy={y}
            r={ci === 3 ? 7 : 4}
            className={cn(ci === 3 ? "fill-primary-glow" : "fill-foreground", "[animation:pulse-soft_2.4s_ease-in-out_infinite]")}
            style={{ animationDelay: `${(ci + i) * 0.25}s` }}
          />
        )),
      )}
    </svg>
  );
}

function WebVisual() {
  return (
    <div className="rounded-lg border border-border bg-background/70 p-2 transition-transform duration-500 group-hover:-translate-y-1">
      <div className="mb-2 flex gap-1">
        <i className="size-1.5 rounded-full bg-foreground/30" />
        <i className="size-1.5 rounded-full bg-foreground/30" />
        <i className="size-1.5 rounded-full bg-foreground/30" />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <div className="col-span-2 h-12 rounded-md bg-linear-to-br from-primary/60 to-primary-glow/20" />
        <div className="h-12 rounded-md bg-foreground/10" />
        <div className="h-5 rounded-md bg-foreground/10" />
        <div className="col-span-2 h-5 rounded-md bg-foreground/10" />
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="flex h-24 items-end justify-center gap-3">
      {["h-20", "h-24", "h-[4.5rem]"].map((h, i) => (
        <div
          key={h}
          className={cn(
            "w-12 rounded-xl border border-border bg-background/70 p-1.5 transition-transform duration-500",
            h,
            i === 1 ? "group-hover:-translate-y-2" : "group-hover:translate-y-1",
          )}
        >
          <div className={cn("h-1/2 rounded-md", i === 1 ? "bg-linear-to-b from-primary to-primary-glow/40" : "bg-foreground/10")} />
          <div className="mt-1.5 h-1 rounded-full bg-foreground/20" />
          <div className="mt-1 h-1 w-2/3 rounded-full bg-foreground/20" />
        </div>
      ))}
    </div>
  );
}

function SaasVisual() {
  return (
    <div className="relative mx-auto h-24 w-40 [perspective:600px]">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{ top: `${i * 22}px`, zIndex: 3 - i }}
          className={cn(
            "absolute inset-x-0 h-12 rounded-lg border border-border [transform:rotateX(58deg)_rotateZ(-8deg)] transition-all duration-500",
            i === 0 ? "bg-linear-to-r from-primary to-primary-glow group-hover:-translate-y-3" : "bg-card",
            i === 2 && "group-hover:translate-y-3",
          )}
        />
      ))}
    </div>
  );
}

const SMALL_VISUAL = { web: <WebVisual />, mobile: <MobileVisual />, saas: <SaasVisual /> } as const;

export function Services() {
  const [custom, ai, ...rest] = FEATURED_SERVICES;
  return (
    <section id="services" className="relative border-t border-border bg-background py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
          <div>
            <Eyebrow>Services</Eyebrow>
            <Headline lines={["Engineering,", "end to end."]} className="text-metal mt-8 text-[clamp(1.9rem,7vw,7.5rem)]" />
          </div>
          <p data-reveal className="text-base leading-relaxed text-muted-foreground">
            Eleven disciplines, one team. From the first sketch to the systems that run your
            business every day.
          </p>
        </div>

        <div data-stagger className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-6">
          <Tilt className="group rounded-3xl panel p-6 md:p-10 lg:col-span-4">
            <div className="grid h-full gap-8 md:grid-cols-2 md:items-center">
              <div className="flex h-full flex-col">
                <span className="eyebrow">01 — Core</span>
                <h3 className="font-display-x mt-5 text-3xl md:text-5xl">{custom.title}</h3>
                <p className="mt-5 max-w-md text-muted-foreground">{custom.text}</p>
                <div className="mt-8 md:mt-auto md:pt-8">
                  <Explore />
                </div>
              </div>
              <CodeVisual />
            </div>
          </Tilt>
          <Tilt className="group flex flex-col rounded-3xl border border-primary/40 bg-linear-to-b from-primary/25 to-surface p-6 md:p-8 lg:col-span-2">
            <span className="eyebrow text-silver">02 — Intelligence</span>
            <NeuralVisual />
            <h3 className="font-display-x mt-2 text-2xl md:text-3xl">{ai.title}</h3>
            <p className="mt-4 text-sm text-silver">{ai.text}</p>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <Explore />
            </div>
          </Tilt>
          {rest.map((s, i) => (
            <Tilt key={s.key} className="group flex flex-col rounded-3xl panel p-6 md:p-8 lg:col-span-2">
              <div className="flex items-start justify-between">
                <span className="eyebrow">0{i + 3}</span>
              </div>
              <div className="my-8">{SMALL_VISUAL[s.key]}</div>
              <h3 className="font-display text-xl font-bold leading-tight [font-stretch:115%] md:text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.text}</p>
              <div className="mt-6">
                <Explore />
              </div>
            </Tilt>
          ))}
        </div>

        <div data-stagger className="mt-16 border-t border-border md:mt-24">
          {MORE_SERVICES.map((s, i) => (
            <a
              key={s.title}
              href="#contact"
              onClick={toContact}
              className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 overflow-hidden border-b border-border py-6 md:grid-cols-[5rem_minmax(0,1.2fr)_minmax(0,1fr)_auto] md:py-8"
            >
              <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-linear-to-r from-primary/20 to-transparent transition-transform duration-500 group-hover:scale-y-100" />
              <span className="eyebrow">{String(i + 6).padStart(2, "0")}</span>
              <h3 className="font-display text-xl font-bold leading-tight [font-stretch:118%] transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">
                {s.title}
              </h3>
              <p className="col-start-2 text-sm text-muted-foreground md:col-start-auto">{s.text}</p>
              <span className="col-start-3 row-start-1 grid size-11 md:row-start-auto place-items-center rounded-full border border-border text-silver transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:col-start-auto md:size-14">
                <s.icon className="size-5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
