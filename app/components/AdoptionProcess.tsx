"use client";

import { ArrowLeft, ArrowRight, Check, FileText, Home, MessageCircle, PawPrint, Search, Users } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal, useInView } from "./Reveal";

const STEPS = [
  {
    icon: Search,
    title: "Find your match",
    short: "Browse and save the pets you like",
    body: "Browse by age, size and personality. Read each pet’s story, then save the ones that feel right so you can compare them later.",
    todo: ["Filter by age, size and location", "Read each pet’s needs and personality", "Save favorites with the heart"],
    tip: "Think about your space and schedule first. A calm adult can suit a busy home better than a puppy.",
  },
  {
    icon: MessageCircle,
    title: "Message the shelter",
    short: "Ask questions before you commit",
    body: "Message the shelter directly from the pet’s page. Ask anything: health, temperament, how they are with kids, cats or other dogs.",
    todo: ["Ask about health and vaccines", "Ask how they do with kids and other pets", "Agree on a day to visit"],
    tip: "There are no silly questions. Shelters would rather answer now than see a pet come back.",
  },
  {
    icon: FileText,
    title: "Send an application",
    short: "A short form about your home",
    body: "Fill in a short application about your home, your routine and any pets you’ve had. It helps the shelter find the right fit, not to judge you.",
    todo: ["Your home and who lives there", "Your daily schedule", "Past pets (first-time adopters are welcome)"],
    tip: "Be honest about your schedule. It helps the shelter match you with a pet who’ll be happy at home.",
  },
  {
    icon: Users,
    title: "Meet and greet",
    short: "Spend time together at the shelter",
    body: "Visit the shelter and spend time with the pet. Bring everyone who’ll live with them, and your other dog too if the shelter allows it.",
    todo: ["Bring the whole household", "Take a short walk or play together", "Ask the staff about daily care"],
    tip: "It’s fine to visit more than once before deciding.",
  },
  {
    icon: Home,
    title: "Approval and home check",
    short: "Make sure your space is ready",
    body: "Some shelters do a quick home visit or video call to check that your space is safe. Once approved, you’ll settle the adoption fee, which varies by shelter.",
    todo: ["Secure gates, windows and balconies", "A quiet corner for them to rest", "Adoption fee and agreement"],
    tip: "Ask what the adoption fee covers. It often includes vaccines and spay or neuter.",
  },
  {
    icon: PawPrint,
    title: "Bring them home",
    short: "Sign, pick up records, settle in",
    body: "Sign the adoption agreement, collect their vet records, and bring your new friend home. Give them a few quiet days to adjust.",
    todo: ["Food, bowls, leash and bed ready", "Vet records and vaccine card", "A few calm days at home to adjust"],
    tip: "Keep the first week simple: same feeding times, short walks, and lots of quiet.",
  },
];

export function AdoptionProcess() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const detail = useRef<HTMLDivElement>(null);
  const pick = (i: number) => {
    setActive(i);
    // on phones the details sit below the list, so bring them into view
    if (window.innerWidth < 1024) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };
  const step = STEPS[active];
  const Icon = step.icon;
  const progress = inView ? ((active + 1) / STEPS.length) * 100 : 0;

  return (
    <div ref={ref} className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      {/* step list */}
      <ol className="relative self-start" aria-label="Adoption steps">
        <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-0.5 rounded-full bg-line" />
        <span
          aria-hidden
          className="absolute left-[1.4rem] top-6 w-0.5 rounded-full bg-accent transition-[height] duration-700 ease-out-soft motion-reduce:transition-none"
          style={{ height: `calc((100% - 3rem) * ${progress / 100})` }}
        />
        {STEPS.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = i === active;
          const done = i < active;
          return (
            <Reveal as="li" key={s.title} delay={i * 70}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-current={isActive ? "step" : undefined}
                className={`group relative flex w-full items-center gap-4 rounded-2xl p-2 pr-4 text-left transition-colors duration-300 ${
                  isActive ? "bg-white shadow-md shadow-black/5" : "hover:bg-white/60"
                }`}
              >
                <span
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color,transform] duration-300 ${
                    isActive
                      ? "scale-110 border-accent bg-accent text-foreground"
                      : done
                        ? "border-accent bg-cream text-accent-deep"
                        : "border-line bg-background text-muted group-hover:border-foreground/30"
                  }`}
                >
                  {done ? <Check className="h-5 w-5" strokeWidth={2.5} /> : <StepIcon className="h-5 w-5" strokeWidth={1.75} />}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-muted">Step {i + 1}</span>
                  <span className={`block font-display text-lg font-semibold leading-snug ${isActive ? "text-foreground" : "text-foreground/80"}`}>
                    {s.title}
                  </span>
                  <span className="hidden text-sm text-muted sm:block">{s.short}</span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </ol>

      {/* step detail */}
      <Reveal delay={150} className="lg:sticky lg:top-24 lg:self-start">
        <div ref={detail} className="scroll-mt-24 overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-black/5 ring-1 ring-line">
          <div key={active} className="settle p-6 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-accent-deep">
                <Icon className="h-7 w-7" strokeWidth={1.75} />
              </span>
              <span className="font-display text-sm font-semibold text-muted">
                {active + 1} of {STEPS.length}
              </span>
            </div>
            <h3 className="mt-6 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-[-0.015em]">{step.title}</h3>
            <p className="mt-3 max-w-[38rem] text-[17px] leading-relaxed text-muted">{step.body}</p>

            <ul className="mt-7 space-y-3">
              {step.todo.map((t, i) => (
                <li key={t} className="settle flex items-start gap-3" style={{ animationDelay: `${120 + i * 80}ms` }}>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-deep">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[16px]">{t}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 rounded-2xl bg-cream px-5 py-4 text-[15px] leading-relaxed text-foreground/85">
              <span className="font-semibold text-foreground">Tip: </span>
              {step.tip}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-line px-6 py-4 sm:px-9">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-cream disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <div className="flex gap-1.5" aria-hidden>
              {STEPS.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-accent" : "w-1.5 bg-line"}`} />
              ))}
            </div>
            {active < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setActive((a) => Math.min(STEPS.length - 1, a + 1))}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-black"
              >
                Next step <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <a
                href="#pets"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-foreground transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-amber-400"
              >
                Find a pet <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

      </Reveal>
    </div>
  );
}
