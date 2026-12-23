import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Illustrative interface mockups for the concept showcase. All content is demo UI. */

const bar = "h-1.5 rounded-full bg-foreground/15";

export function BrowserFrame({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card shadow-stage", className)}>
      <div className="flex items-center gap-3 border-b border-border bg-surface px-3 py-2">
        <span className="flex gap-1.5">
          <i className="size-2 rounded-full bg-foreground/20" />
          <i className="size-2 rounded-full bg-foreground/20" />
          <i className="size-2 rounded-full bg-foreground/20" />
        </span>
        <span className="truncate rounded-full bg-background/70 px-3 py-0.5 font-mono text-[0.6rem] text-muted-foreground">
          concept / {label}
        </span>
      </div>
      <div className="aspect-[16/10] bg-background/60 text-[0.6rem] text-muted-foreground">{children}</div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="flex w-[13%] shrink-0 flex-col gap-2 border-r border-border bg-surface/60 p-2">
      <i className="mb-2 size-4 rounded-md bg-primary" />
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className={cn("h-2 rounded-full", i === 1 ? "bg-primary-glow/70" : "bg-foreground/10")} />
      ))}
    </div>
  );
}

function LineChart() {
  return (
    <svg viewBox="0 0 300 110" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id="mock-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:var(--primary)]" stopOpacity="0.45" />
          <stop offset="1" className="[stop-color:var(--primary)]" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[25, 55, 85].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-border" strokeWidth="1" />
      ))}
      <path d="M0 90 C40 80 55 50 90 58 S150 86 180 46 S250 30 300 12 V110 H0Z" fill="url(#mock-area)" />
      <path
        d="M0 90 C40 80 55 50 90 58 S150 86 180 46 S250 30 300 12"
        fill="none"
        className="stroke-primary-glow"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SaasMock() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="grid grid-cols-3 gap-2">
          {["Revenue", "Active users", "Retention"].map((k, i) => (
            <div key={k} className="rounded-lg border border-border bg-card p-2">
              <p>{k}</p>
              <div className={cn("mt-2 h-2.5 rounded-full bg-foreground/80", ["w-2/3", "w-1/2", "w-3/5"][i])} />
              <div className="mt-1.5 h-1 w-1/3 rounded-full bg-primary-glow" />
            </div>
          ))}
        </div>
        <div className="min-h-0 flex-1 rounded-lg border border-border bg-card p-2">
          <LineChart />
        </div>
        <div className="grid grid-cols-[2fr_1fr] gap-2">
          <div className="space-y-1.5 rounded-lg border border-border bg-card p-2">
            {["w-full", "w-4/5", "w-2/3"].map((w) => (
              <div key={w} className={cn(bar, w)} />
            ))}
          </div>
          <div className="flex items-end gap-1 rounded-lg border border-border bg-card p-2">
            {["h-2", "h-4", "h-3", "h-6", "h-5", "h-7"].map((h, i) => (
              <i key={i} className={cn("flex-1 rounded-sm bg-primary/70", h)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EnterpriseMock() {
  const rows = ["Approved", "In review", "Approved", "Pending", "Approved", "In review"];
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="min-w-0 flex-1 p-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="h-2.5 w-24 rounded-full bg-foreground/70" />
          <div className="h-5 w-16 rounded-md bg-primary" />
        </div>
        <div className="divide-y divide-border rounded-lg border border-border bg-card">
          {rows.map((status, i) => (
            <div key={i} className="grid grid-cols-[auto_2fr_1fr_auto] items-center gap-3 px-2 py-1.5">
              <i className="size-3.5 rounded-full bg-foreground/15" />
              <div className={cn(bar, i % 2 ? "w-3/5" : "w-4/5")} />
              <div className={cn(bar, "w-2/3")} />
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.5rem]",
                  status === "Approved" ? "bg-primary/25 text-foreground" : "bg-foreground/10",
                )}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AiMock() {
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="ml-auto max-w-[60%] rounded-xl rounded-br-sm bg-primary/30 px-3 py-2 text-foreground">
        Summarise last quarter&rsquo;s support tickets.
      </div>
      <div className="max-w-[78%] space-y-1.5 rounded-xl rounded-bl-sm border border-border bg-card px-3 py-2.5">
        <div className={cn(bar, "w-full")} />
        <div className={cn(bar, "w-11/12")} />
        <div className={cn(bar, "w-3/4")} />
        <div className="flex gap-1.5 pt-1.5">
          {["Source 1", "Source 2", "Source 3"].map((s) => (
            <span key={s} className="rounded-full border border-border px-2 py-0.5 text-[0.5rem]">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="max-w-[50%] space-y-1.5 rounded-xl rounded-bl-sm border border-border bg-card px-3 py-2.5">
        <div className={cn(bar, "w-full bg-primary-glow/50 [animation:pulse-soft_1.6s_infinite]")} />
        <div className={cn(bar, "w-2/3 bg-primary-glow/50 [animation:pulse-soft_1.6s_0.3s_infinite]")} />
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2">
        <span>Ask anything</span>
        <i className="h-3 w-px bg-foreground [animation:caret_1s_steps(1)_infinite]" />
        <i className="ml-auto size-4 rounded-full bg-primary" />
      </div>
    </div>
  );
}

export function CommerceMock() {
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex items-center gap-2">
        <div className="h-2.5 w-14 rounded-full bg-foreground/70" />
        <div className="ml-auto h-5 flex-1 max-w-[45%] rounded-full border border-border bg-surface" />
        <i className="size-5 rounded-full bg-primary" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-4 gap-2">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="flex flex-col rounded-lg border border-border bg-card p-1.5">
            <div
              className={cn(
                "min-h-0 flex-1 rounded-md",
                i % 3 === 0 ? "bg-linear-to-br from-primary/60 to-primary-glow/30" : "bg-linear-to-br from-foreground/15 to-foreground/5",
              )}
            />
            <div className={cn(bar, "mt-1.5 w-4/5")} />
            <div className="mt-1 h-1.5 w-1/3 rounded-full bg-foreground/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function BookingMock() {
  const slots = [2, 7, 9, 13, 16, 18, 22, 25, 29, 31];
  return (
    <div className="flex h-full gap-2 p-3">
      <div className="grid min-w-0 flex-1 grid-cols-7 grid-rows-5 gap-1">
        {Array.from({ length: 35 }, (_, i) => (
          <div
            key={i}
            className={cn(
              "rounded-md border border-border p-1",
              slots.includes(i) ? "bg-primary/35" : "bg-card",
              i === 16 && "ring-1 ring-primary-glow",
            )}
          >
            <span className="text-[0.5rem]">{i + 1 <= 31 ? i + 1 : ""}</span>
          </div>
        ))}
      </div>
      <div className="flex w-[28%] flex-col gap-1.5 rounded-lg border border-border bg-card p-2">
        <p className="text-foreground">Available times</p>
        {["09:00", "10:30", "13:00", "15:30"].map((t, i) => (
          <span key={t} className={cn("rounded-md border border-border px-2 py-1 text-center", i === 1 && "bg-foreground text-background")}>
            {t}
          </span>
        ))}
        <span className="mt-auto rounded-md bg-primary px-2 py-1 text-center text-primary-foreground">Confirm</span>
      </div>
    </div>
  );
}

export function BusinessMock() {
  const cols = [
    { name: "Leads", n: 3 },
    { name: "Proposal", n: 2 },
    { name: "Negotiation", n: 3 },
    { name: "Won", n: 1 },
  ];
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="grid min-w-0 flex-1 grid-cols-4 gap-2 p-3">
        {cols.map((c, ci) => (
          <div key={c.name} className="flex flex-col gap-1.5 rounded-lg bg-surface/70 p-1.5">
            <p className="flex items-center gap-1 text-foreground">
              <i className={cn("size-1.5 rounded-full", ci === 3 ? "bg-primary-glow" : "bg-foreground/40")} />
              {c.name}
            </p>
            {Array.from({ length: c.n }, (_, i) => (
              <div key={i} className="space-y-1 rounded-md border border-border bg-card p-1.5">
                <div className={cn(bar, "w-4/5")} />
                <div className={cn(bar, "w-1/2")} />
                <i className="block size-2.5 rounded-full bg-primary/60" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[2rem] border border-border bg-surface p-1.5 shadow-stage", className)}>
      <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[1.6rem] bg-background text-[0.6rem] text-muted-foreground">
        <i className="mx-auto mt-2 h-3.5 w-14 shrink-0 rounded-full bg-surface" />
        {children}
      </div>
    </div>
  );
}

export function MobileMock() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">
      <p>Good morning</p>
      <div className="rounded-xl bg-linear-to-br from-primary to-primary-glow p-3 text-primary-foreground">
        <p className="opacity-80">Today</p>
        <div className="mt-2 h-3 w-2/3 rounded-full bg-primary-foreground/90" />
        <div className="mt-3 flex gap-1">
          <i className="h-1 flex-1 rounded-full bg-primary-foreground/80" />
          <i className="h-1 flex-1 rounded-full bg-primary-foreground/30" />
        </div>
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-border bg-card p-2">
          <i className="size-5 shrink-0 rounded-md bg-foreground/15" />
          <div className="flex-1 space-y-1">
            <div className={cn(bar, "w-3/4")} />
            <div className={cn(bar, "w-1/2")} />
          </div>
        </div>
      ))}
      <div className="mt-auto flex justify-around rounded-full border border-border bg-surface py-2">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={cn("size-2.5 rounded-full", i === 0 ? "bg-primary-glow" : "bg-foreground/20")} />
        ))}
      </div>
    </div>
  );
}

export function EducationMock() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">
      <p className="text-foreground">My courses</p>
      {["Algebra II", "World History", "Biology"].map((c, i) => (
        <div key={c} className="rounded-xl border border-border bg-card p-2.5">
          <div className={cn("mb-2 h-10 rounded-lg", i === 0 ? "bg-linear-to-br from-primary/70 to-primary-glow/40" : "bg-foreground/10")} />
          <p className="text-foreground">{c}</p>
          <div className="mt-1.5 h-1 rounded-full bg-foreground/10">
            <div className={cn("h-full rounded-full bg-primary-glow", ["w-3/4", "w-2/5", "w-1/5"][i])} />
          </div>
        </div>
      ))}
      <span className="mt-auto rounded-full bg-foreground py-2 text-center text-background">Continue lesson</span>
    </div>
  );
}
