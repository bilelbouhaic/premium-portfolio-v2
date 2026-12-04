"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "lucide-react";
import { experienceData } from "../data/portfolio";
import { Reveal, SectionHeader } from "./motion";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative px-5 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="experience-title"
          eyebrow="Expérience Professionnelle"
          title={
            <>
              Un parcours international,{" "}
              <span className="text-subtle">de la data au produit.</span>
            </>
          }
        />

        <ol ref={listRef} className="relative">
          {/* Rail + scroll-linked progress */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[calc(220px+7px)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0 md:left-[calc(220px+7px)]"
          />

          {experienceData.map((item, i) => (
            <Reveal
              as="li"
              key={`${item.company}-${item.date}`}
              delay={0.04 * i}
              className="relative grid gap-3 pb-14 pl-10 last:pb-0 md:grid-cols-[220px_1fr] md:gap-0 md:pl-0"
            >
              {/* Date column */}
              <div className="md:pt-1 md:pr-12 md:text-right">
                <p className="font-mono text-[13px] text-muted">{item.date}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[13px] text-subtle md:justify-end">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.location}
                </p>
              </div>

              {/* Node */}
              <span
                aria-hidden="true"
                className={`absolute top-1.5 left-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border md:left-[220px] ${
                  item.isCurrent ? "border-accent bg-ink" : "border-line-strong bg-ink"
                }`}
              >
                <span
                  className={`h-[7px] w-[7px] rounded-full ${item.isCurrent ? "bg-accent" : "bg-subtle"}`}
                />
                {item.isCurrent && (
                  <span className="absolute inset-0 animate-ping rounded-full border border-accent opacity-50 motion-reduce:animate-none" />
                )}
              </span>

              {/* Card */}
              <div
                className={`rounded-[1.5rem] border p-7 transition-colors duration-500 md:ml-12 md:p-8 ${
                  item.isCurrent
                    ? "border-accent/30 bg-[linear-gradient(180deg,rgba(41,151,255,0.07),rgba(20,20,22,1)_60%)]"
                    : "border-line bg-card hover:border-line-strong"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-fg md:text-2xl">
                    {item.role}
                  </h3>
                  {item.isCurrent && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                      Poste actuel
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[15px] font-medium text-muted">{item.company}</p>

                <ul className="mt-6 space-y-3">
                  {item.details.map((d) => (
                    <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-subtle"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
