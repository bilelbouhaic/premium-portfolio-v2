"use client";

import { Monitor, Server, Workflow } from "lucide-react";
import { projects, skillsData, type SkillGroup } from "../data/portfolio";
import { Reveal, SectionHeader } from "./motion";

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
      className="group relative mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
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
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-surface px-5 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="skills-title"
          eyebrow="Compétences Techniques"
          title={
            <>
              Une boîte à outils complète,{" "}
              <span className="text-subtle">du pixel à la donnée.</span>
            </>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          {skillsData.map((skill, i) => {
            const Icon = icons[skill.key];
            return (
              <Reveal
                key={skill.key}
                delay={i * 0.1}
                as="article"
                className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-8 transition-[border-color,transform] duration-700 ease-[var(--ease-apple)] hover:-translate-y-1 hover:border-line-strong md:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-elevated">
                  <Icon className="h-5 w-5 text-fg" strokeWidth={1.5} />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-fg">
                  {skill.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{skill.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                  {skill.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-fg/85 transition-colors duration-300 hover:border-white/30 hover:text-fg"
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
