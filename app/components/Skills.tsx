"use client";

import { Monitor, Server, Workflow } from "lucide-react";
import { projects, skillsData, type SkillGroup } from "../data/portfolio";
import { Reveal, SectionHeader } from "./motion";
import { useLocale } from "./i18n";

const icons: Record<SkillGroup["key"], typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  automation: Workflow,
};

// Every technology mentioned across skills and projects, de-duplicated.
const allTech = Array.from(
  new Set([...skillsData.flatMap((s) => s.tags), ...projects.flatMap((p) => p.technologies)]),
);

function Marquee() {
  const row = [...allTech, ...allTech];
  return (
    <div
      className="group relative mt-10 overflow-hidden md:mt-14 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="rounded-full border border-line bg-card px-4 py-2 text-sm whitespace-nowrap text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t, locale } = useLocale();
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-surface px-5 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="skills-title"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
        />

        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {skillsData.map((skill, i) => {
            const Icon = icons[skill.key];
            return (
              <Reveal
                key={skill.key}
                delay={i * 0.1}
                as="article"
                className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card p-5 transition-[border-color,transform] duration-700 ease-[var(--ease-apple)] hover:-translate-y-1 hover:border-line-strong md:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-elevated">
                    <Icon className="h-4 w-4 text-fg" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-fg md:text-xl">
                    {skill.title[locale]}
                  </h3>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{skill.description[locale]}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {skill.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line-strong px-2.5 py-0.5 text-[12px] text-fg/85 transition-colors duration-300 hover:border-white/30 hover:text-fg"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Marquee />
    </section>
  );
}
