"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "./Reveal";

const THREAD = [
  { from: "adopter", text: "Hi! Is Luna okay with cats? We have a calm 6-year-old cat." },
  { from: "shelter", text: "She is! Luna lived with two cats at her foster home." },
  { from: "adopter", text: "Great. Could we visit on Saturday morning?" },
  { from: "shelter", text: "Saturday at 10 works. We’ll have her ready to meet you." },
];

/** A preview of the shelter inbox: messages arrive one by one once it's in view. */
export function ShelterInbox() {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(THREAD.length);
      return;
    }
    if (count >= THREAD.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 1400);
    return () => clearTimeout(t);
  }, [inView, count]);

  const typing = inView && count < THREAD.length;

  return (
    <div ref={ref} className="rounded-[2rem] bg-[#3a2b21] p-3 shadow-2xl shadow-black/30 ring-1 ring-white/10">
      <div className="rounded-[1.6rem] bg-background text-foreground">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <div className="relative h-11 w-11 overflow-hidden rounded-full">
            <Image src="/pet-2.jpg" alt="" fill sizes="44px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold leading-tight">About Luna</p>
            <p className="text-sm text-muted">Pug · 3 years · Example shelter</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Online
          </span>
        </div>
        <div className="flex min-h-[19rem] flex-col justify-end gap-2.5 px-4 py-5 sm:px-5">
          {THREAD.slice(0, count).map((m, i) => (
            <p
              key={i}
              className={`settle max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
                m.from === "adopter" ? "self-end rounded-br-md bg-foreground text-white" : "self-start rounded-bl-md bg-cream"
              }`}
            >
              {m.text}
            </p>
          ))}
          {typing && count > 0 && (
            <span
              className={`flex w-fit gap-1 rounded-2xl px-4 py-3 ${THREAD[count].from === "adopter" ? "self-end bg-foreground/10" : "self-start bg-cream"}`}
              aria-hidden
            >
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 120}ms` }} />
              ))}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
