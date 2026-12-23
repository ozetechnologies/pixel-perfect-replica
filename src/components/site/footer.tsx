import { ArrowUpRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { CONTACT_EMAIL, FEATURED_SERVICES, MORE_SERVICES, NAV } from "./data";
import { Logo } from "./primitives";

const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  scrollToId(id);
};

export function Footer() {
  const services = [...FEATURED_SERVICES.map((s) => s.title), ...MORE_SERVICES.map((s) => s.title)];
  const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,1fr)]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">
              Premium software engineering — custom software, web, mobile, AI and SaaS products.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-5">Services</p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" onClick={go("services")} className={linkClass}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid gap-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={go(n.id)} className={linkClass}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Contact</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-flex items-center gap-1.5 break-all text-sm text-foreground"
            >
              <span className="border-b border-primary pb-0.5">{CONTACT_EMAIL}</span>
              <ArrowUpRight className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4">
              <a
                href="https://www.ozetechnologies.com/"
                className={linkClass}
                target="_blank"
                rel="noreferrer"
              >
                ozetechnologies.com
              </a>
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-border py-6 sm:flex-row">
          <p className="eyebrow">© {new Date().getFullYear()} OZE Technologies. All rights reserved.</p>
          <a href="#home" onClick={go("home")} className="eyebrow text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="font-display-x pointer-events-none -mb-[0.16em] select-none text-center text-[27vw] leading-none text-metal opacity-[0.07]"
      >
        OZE
      </div>
    </footer>
  );
}
