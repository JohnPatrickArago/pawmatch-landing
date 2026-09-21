import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";

const galleryPets = [
  {
    src: "/pet-1.jpg",
    name: "Rex",
    age: "4 months",
    className: "sm:row-span-2",
  },
  {
    src: "/pet-2.jpg",
    name: "Luna",
    age: "3 years",
    className: "",
  },
  {
    src: "/pet-3.jpg",
    name: "Biscuit",
    age: "1 year",
    className: "",
  },
  {
    src: "/pet-4.jpg",
    name: "Max & Miso",
    age: "2 years",
    className: "sm:col-span-2",
  },
  {
    src: "/pet-5.jpg",
    name: "Koda",
    age: "5 years",
    className: "",
  },
];

const benefits = [
  {
    title: "Verified Shelters",
    description:
      "Every listing comes from a real, verified shelter or rescue.",
  },
  {
    title: "Direct Messaging",
    description:
      "Talk to the shelter directly instead of waiting on hold.",
  },
  {
    title: "Ready-to-Adopt Checklist",
    description:
      "A simple guide so you're ready before you bring your pet home.",
  },
];

const steps = [
  { label: "Browse" },
  { label: "Message" },
  { label: "Adopt" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-lg font-bold text-white">PawMatch</span>
          <div className="hidden items-center gap-8 sm:flex">
            <a
              href="#gallery"
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              Browse Pets
            </a>
            <a
              href="#shelters"
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              For Shelters
            </a>
          </div>
          <a
            href="#cta"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            Find a Pet
          </a>
        </div>
      </nav>

      <main>
        {/* Hero: full-bleed photo */}
        <section className="relative flex h-[85vh] min-h-[560px] w-full items-end overflow-hidden sm:h-[90vh]">
          <Image
            src="/pet-1.jpg"
            alt="A young dog looking up curiously, available for adoption"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 sm:pb-20">
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Every Pet Deserves a Home.
            </h1>
            <p className="mt-4 max-w-lg text-base text-white/85 sm:text-lg">
              Browse adoptable pets from local shelters and message them
              directly — no endless phone tag.
            </p>

            <div className="mt-8 flex w-full max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-xl shadow-black/20">
              <Search className="ml-3 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search by breed or location"
                aria-label="Search by breed or location"
                className="w-full min-w-0 truncate bg-transparent px-1 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none sm:text-base"
              />
              <button
                type="button"
                aria-label="Search"
                className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 sm:px-5"
              >
                <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Meet Some Pets
          </h2>
          <p className="mt-3 text-sm text-muted">
            Example listings — real pets update daily.
          </p>

          <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 sm:gap-4">
            {galleryPets.map((pet) => (
              <div
                key={pet.name}
                className={`group relative overflow-hidden rounded-xl bg-black/5 ${pet.className}`}
              >
                <Image
                  src={pet.src}
                  alt={`${pet.name}, an adoptable pet`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                  <p className="text-sm font-semibold text-white sm:text-base">
                    {pet.name} · {pet.age}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why PawMatch - typography only */}
        <section id="shelters" className="border-t border-black/5">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Why PawMatch
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-0">
              {benefits.map((benefit, i) => (
                <div
                  key={benefit.title}
                  className={`px-0 sm:px-8 ${
                    i > 0 ? "sm:border-l sm:border-foreground/10" : ""
                  }`}
                >
                  <h3 className="text-lg font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works - horizontal timeline */}
        <section className="border-t border-black/5 bg-white/60">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Adopt in three steps
            </h2>

            <div className="mt-16 flex flex-col gap-10 sm:mt-20 sm:flex-row sm:items-start sm:gap-0">
              {steps.map((step, i) => (
                <div
                  key={step.label}
                  className="relative flex flex-1 flex-row items-center gap-4 sm:flex-col sm:items-center sm:gap-0"
                >
                  {/* connecting line */}
                  {i > 0 && (
                    <span className="absolute left-4 top-[-1.75rem] h-8 w-px bg-foreground/15 sm:left-[-50%] sm:top-4 sm:h-px sm:w-full" />
                  )}
                  <span className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-base font-semibold text-foreground sm:mt-4">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA - photo band */}
        <section id="cta" className="relative flex min-h-[420px] items-center overflow-hidden">
          <Image
            src="/pet-2.jpg"
            alt="A dog wrapped in a blanket, waiting to be adopted"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 text-center sm:py-24">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Your new best friend is waiting
            </h2>
            <a
              href="#gallery"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
            >
              Find a Pet
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-6 py-10 text-center text-sm text-muted">
          <span className="font-bold text-foreground">PawMatch</span>
          <span>© 2026 PawMatch.</span>
        </div>
      </footer>
    </div>
  );
}
