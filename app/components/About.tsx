"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { experienceData } from "../data/portfolio";
import { useLocale } from "./i18n";
import { Reveal } from "./motion";

/** One word whose brightness follows scroll progress. */
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre motion-reduce:!opacity-100">
      {children}
    </motion.span>
  );
}

const factIcons = [MapPin, GraduationCap, Briefcase];
const companies = experienceData.map((e) => e.company);

export default function About() {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = t.about.statement.split(" ");

  return (
    <section id="about" aria-labelledby="about-title" className="relative px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 id="about-title" className="mb-5 text-sm font-medium tracking-wide text-accent">
            {t.about.eyebrow}
          </h2>
        </Reveal>

        <p
          ref={ref}
          lang={locale}
          className="text-[1.75rem] leading-[1.22] font-semibold tracking-[-0.03em] text-fg sm:text-4xl md:text-5xl md:leading-[1.15] lg:text-[3.5rem]"
        >
          {words.map((w, i) => {
            const start = i / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                {i < words.length - 1 ? `${w} ` : w}
              </Word>
            );
          })}
        </p>

        <Reveal delay={0.1} className="mt-8 md:mt-12">
          <ul className="flex flex-wrap gap-2.5">
            {t.about.facts.map((f, i) => {
              const Icon = factIcons[i];
              return (
                <li
                  key={f}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-[14px] text-muted"
                >
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  {f}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 border-t border-line pt-8 md:mt-16 md:pt-10">
          <h3 className="mb-5 text-xs font-medium tracking-[0.18em] text-subtle uppercase">{t.about.worked}</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
            {companies.map((c) => (
              <li
                key={c}
                className="text-xl font-semibold tracking-[-0.02em] text-subtle transition-colors duration-500 hover:text-fg md:text-2xl"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
