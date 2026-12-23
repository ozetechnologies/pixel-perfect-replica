import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { inquirySchema } from "@/lib/inquiries";
import { submitInquiry } from "@/lib/inquiries.functions";
import { CONTACT_EMAIL, PROJECT_TYPES } from "./data";
import { ctaArrowClass, ctaClass, Eyebrow, Headline } from "./primitives";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 px-4 text-base text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring md:text-base";

export function Contact() {
  const [projectType, setProjectType] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const send = useServerFn(submitInquiry);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setDone(true);
      else toast.error("We couldn't send your message. Please try again.");
    },
    onError: () => toast.error("We couldn't send your message. Please try again."),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "");
    const parsed = inquirySchema.safeParse({
      name: text("name"),
      email: text("email"),
      company: text("company"),
      projectType,
      message: text("message"),
      trap: text("website"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const err = (key: string) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border bg-background py-24 md:py-40">
      <div aria-hidden className="absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_at_20%_30%,#000,transparent_65%)]" />
      <div aria-hidden data-parallax="18" className="pointer-events-none absolute -right-[10%] bottom-0 size-[70vmin] rounded-full bg-primary/25 blur-[150px]" />
      <div className="relative mx-auto grid max-w-[1600px] gap-14 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-20">
        <div>
          <Eyebrow>Start a project</Eyebrow>
          <Headline
            lines={["Have an idea?", "Let’s", "engineer it."]}
            className="text-metal mt-8 text-[clamp(2rem,4.7vw,5.5rem)]"
          />
          <p data-reveal className="mt-8 max-w-lg text-lg text-silver md:text-xl">
            Tell us what you&rsquo;re planning. We&rsquo;ll help turn your vision into a powerful
            digital solution.
          </p>
          <div data-reveal className="mt-10">
            <p className="eyebrow mb-2">Or email us directly</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-flex items-center gap-2 break-all font-display text-xl font-bold [font-stretch:115%] md:text-3xl"
            >
              <span className="border-b border-primary pb-1">{CONTACT_EMAIL}</span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div data-reveal className="rounded-3xl panel p-6 md:p-9">
          {done ? (
            <div className="flex min-h-96 flex-col items-start justify-center" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-linear-to-br from-primary to-primary-glow text-primary-foreground">
                <Check className="size-6" />
              </span>
              <h3 className="font-display-x mt-8 text-3xl">Message received.</h3>
              <p className="mt-4 text-muted-foreground">
                Thank you — your project inquiry has reached the OZE Technologies team.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name" className="eyebrow mb-2 block">
                    Name
                  </Label>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} className={fieldClass} />
                  {err("name")}
                </div>
                <div>
                  <Label htmlFor="email" className="eyebrow mb-2 block">
                    Email
                  </Label>
                  <Input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={fieldClass} />
                  {err("email")}
                </div>
              </div>
              <div>
                <Label htmlFor="company" className="eyebrow mb-2 block">
                  Company <span className="normal-case tracking-normal">(optional)</span>
                </Label>
                <Input id="company" name="company" autoComplete="organization" maxLength={120} className={fieldClass} />
              </div>
              <fieldset>
                <legend className="eyebrow mb-3">What are you building?</legend>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={projectType === t}
                      onClick={() => setProjectType(projectType === t ? "" : t)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                        projectType === t
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-silver hover:border-foreground/40",
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <Label htmlFor="message" className="eyebrow mb-2 block">
                  Project details
                </Label>
                <Textarea id="message" name="message" rows={5} maxLength={3000} className={cn(fieldClass, "h-auto py-3")} />
                {err("message")}
              </div>
              <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button type="submit" disabled={mutation.isPending} className={cn(ctaClass.primary, "mt-2 justify-self-start disabled:opacity-60")}>
                <span>{mutation.isPending ? "Sending" : "Send inquiry"}</span>
                <span className={ctaArrowClass.primary}>
                  {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <ArrowUpRight className="size-4" />}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
