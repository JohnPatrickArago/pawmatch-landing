import Image from "next/image";
import { ArrowRight, ClipboardCheck, Heart, Inbox, LayoutList, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { AdoptionProcess } from "./components/AdoptionProcess";
import { HeroAndGallery } from "./components/HeroAndGallery";
import { Logo, Nav } from "./components/Nav";
import { Reveal } from "./components/Reveal";
import { ShelterInbox } from "./components/ShelterInbox";

const wrap = "mx-auto max-w-6xl px-5 sm:px-6";
const h2 = "font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em]";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified shelters only",
    description: "Every listing comes from a real shelter or rescue we’ve checked, so you know who you’re talking to.",
  },
  {
    icon: MessageCircle,
    title: "Message them directly",
    description: "Ask questions right on the pet’s page instead of calling and waiting on hold.",
  },
  {
    icon: ClipboardCheck,
    title: "A ready-to-adopt checklist",
    description: "Know what to prepare before you visit, from documents to a quiet corner at home.",
  },
  {
    icon: Heart,
    title: "Save and compare",
    description: "Heart the pets you like and come back to them when you’re ready to decide.",
  },
];

const shelterPoints = [
  { icon: LayoutList, title: "List pets in minutes", body: "Add photos, a short story and their needs. Update or mark them adopted anytime." },
  { icon: Inbox, title: "One inbox for every adopter", body: "Questions arrive in one place, tied to the pet they’re about. No more missed calls." },
  { icon: Sparkles, title: "Better-prepared adopters", body: "Adopters read the checklist first, so they arrive with the right documents and questions." },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <Nav />

      <main>
        <HeroAndGallery />

        {/* why pawmatch */}
        <section className="border-t border-line bg-cream/60">
          <div className={`${wrap} grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
            <Reveal>
              <h2 className={h2}>Adoption without the phone tag</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
                PawMatch puts shelters and adopters in the same conversation, so you can find the right pet without weeks of
                calls and missed messages.
              </p>
            </Reveal>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <Reveal as="li" key={b.title} delay={i * 90} className="group">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-accent-deep shadow-sm ring-1 ring-line transition-transform duration-500 ease-out-soft group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{b.description}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* adoption process */}
        <section id="process" className="border-t border-line">
          <div className={`${wrap} py-20 sm:py-28`}>
            <Reveal className="max-w-2xl">
              <h2 className={h2}>How adoption works, step by step</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                From the first message to the first night at home. Tap a step to see what happens and what to prepare.
              </p>
            </Reveal>
            <AdoptionProcess />
          </div>
        </section>

        {/* for shelters */}
        <section id="shelters" className="relative overflow-hidden bg-bark text-white">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-3xl" />
          <div className={`${wrap} relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <Reveal>
                <h2 className={h2}>For shelters: fewer calls, better matches</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
                  Spend less time on the phone and more time with the animals. PawMatch brings adopters to you already
                  informed.
                </p>
              </Reveal>
              <ul className="mt-10 space-y-7">
                {shelterPoints.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <Reveal as="li" key={p.title} delay={i * 100} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                        <p className="mt-1 leading-relaxed text-white/70">{p.body}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
              <Reveal delay={300}>
                <a
                  href="mailto:hello@pawmatch.example"
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-foreground transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
                >
                  List your shelter
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <ShelterInbox />
            </Reveal>
          </div>
        </section>

        {/* final cta */}
        <section id="cta" className="relative flex min-h-[520px] items-center overflow-hidden">
          <Image src="/pet-2.jpg" alt="Luna, a pug wrapped in a blanket, waiting to be adopted" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className={`${wrap} relative z-10 w-full py-20`}>
            <Reveal className="max-w-xl">
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.02em] text-white">
                Your new best friend is waiting.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Luna has been looking for a warm lap for a while. So have a lot of her friends.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#pets"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-foreground transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
                >
                  Find a pet
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#process"
                  className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-foreground"
                >
                  Read the adoption guide
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]`}>
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs leading-relaxed text-muted">Helping shelter pets in Laguna find homes, one message at a time.</p>
          </div>
          <div>
            <p className="font-display font-semibold">Adopt</p>
            <ul className="mt-3 space-y-2 text-muted">
              {[
                ["#pets", "Browse pets"],
                ["#process", "Adoption process"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-block transition-[color,transform] duration-200 hover:translate-x-1 hover:text-foreground">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display font-semibold">Shelters</p>
            <ul className="mt-3 space-y-2 text-muted">
              <li>
                <a href="#shelters" className="inline-block transition-[color,transform] duration-200 hover:translate-x-1 hover:text-foreground">
                  For shelters
                </a>
              </li>
              <li>
                <a href="mailto:hello@pawmatch.example" className="inline-block transition-[color,transform] duration-200 hover:translate-x-1 hover:text-foreground">
                  List your shelter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className={`${wrap} flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:justify-between`}>
            <span>© 2026 PawMatch</span>
            <span>Pets and shelters shown are examples.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
