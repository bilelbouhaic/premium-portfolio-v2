"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Database, GraduationCap, Monitor, Server } from "lucide-react";
import { experienceData, profile, projects } from "../data/portfolio";
import { Reveal, SectionHeader } from "./motion";

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  // Write straight to the DOM node: no re-render per animation frame.
  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (reduce) {
      node.textContent = String(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      0
    </span>
  );
}

const countries = ["France", "Hongrie", "Algérie"];

const stats = [
  { value: experienceData.length, label: "Expériences professionnelles" },
  { value: projects.length, label: "Projets présentés" },
  { value: countries.length, label: `Pays — ${countries.join(" · ")}` },
];

// The three disciplines named in the bio — "Full Stack (Web, Backend & Data)" —
// each illustrated with work drawn from the experience section.
const pillars = [
  {
    Icon: Monitor,
    title: "Web",
    text: "Interfaces dynamiques et responsives avec Next.js, React et Angular.",
  },
  {
    Icon: Server,
    title: "Backend",
    text: "API RESTful, logique métier ASP.NET et évolutions de microservices.",
  },
  {
    Icon: Database,
    title: "Data",
    text: "Pipelines ETL, optimisation SQL, Data Warehouses et tableaux de bord BI.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="about-title"
          eyebrow="À propos"
          title={
            <>
              Concevoir et faire évoluer des systèmes{" "}
              <span className="text-subtle">performants et scalables.</span>
            </>
          }
          lede={profile.bio}
        />

        <div className="grid gap-4 md:grid-cols-6">
          {/* Education / current role */}
          <Reveal className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-8 md:col-span-3 md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition-opacity duration-700 group-hover:opacity-80"
            />
            <GraduationCap className="h-7 w-7 text-accent" strokeWidth={1.5} />
            <p className="mt-8 text-sm text-subtle">Formation</p>
            <p className="mt-2 text-2xl leading-snug font-medium tracking-tight text-fg md:text-[1.75rem]">
              {profile.education}
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="text-sm text-subtle">Poste actuel</p>
              <p className="mt-1.5 text-lg text-fg">{profile.currentPosition}</p>
            </div>
          </Reveal>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3 md:col-span-3 md:grid-cols-1">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={0.08 * (i + 1)}
                className="flex items-center gap-6 rounded-[1.75rem] border border-line bg-card px-8 py-6"
              >
                <span className="text-titanium text-5xl font-semibold tracking-[-0.04em] md:text-6xl">
                  <CountUp to={s.value} />
                </span>
                <span className="text-[15px] leading-snug text-muted">{s.label}</span>
              </Reveal>
            ))}
          </div>

          {/* Pillars */}
          {pillars.map(({ Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={0.08 * i}
              className="rounded-[1.75rem] border border-line bg-card p-8 transition-colors duration-500 hover:border-line-strong md:col-span-2"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft">
                <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
