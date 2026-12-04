"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Plus, X } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import { EASE, Reveal, SectionHeader } from "./motion";

function TechPills({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {shown.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-muted"
        >
          {t}
        </li>
      ))}
      {rest > 0 && (
        <li className="rounded-full border border-line px-2.5 py-1 text-xs text-subtle">
          +{rest}
        </li>
      )}
    </ul>
  );
}

function ProjectCard({
  project,
  index,
  featured,
  onOpen,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  onOpen: () => void;
}) {
  return (
    <Reveal
      as="article"
      delay={featured ? 0 : (index % 2) * 0.1}
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-card transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-apple)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]" : ""
      }`}
    >
      {/* Media */}
      <div
        className={`relative overflow-hidden bg-elevated ${
          featured ? "aspect-[1700/1120] lg:aspect-auto lg:min-h-[460px]" : "aspect-[1700/1120]"
        }`}
      >
        <Image
          src={project.thumbnail}
          alt={`Aperçu du projet ${project.title}`}
          fill
          placeholder="blur"
          sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-apple)] group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 ring-1 ring-white/5 ring-inset"
        />
        {project.images.length > 1 && (
          <span className="glass absolute top-4 left-4 rounded-full border border-line px-3 py-1 text-xs text-fg">
            {project.images.length} captures
          </span>
        )}
      </div>

      {/* Copy */}
      <div className={`flex flex-1 flex-col p-7 md:p-9 ${featured ? "lg:justify-center lg:p-12" : ""}`}>
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
          {project.category}
        </p>
        <h3
          className={`mt-3 font-semibold tracking-[-0.025em] text-fg ${
            featured ? "text-3xl md:text-4xl" : "text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-4 text-[15px] leading-relaxed text-muted ${
            featured ? "" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-6">
          <TechPills items={project.technologies} max={featured ? 8 : 5} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-4"
          >
            Voir les détails
            <Plus className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" />
          </button>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1 text-[15px] text-muted transition-colors hover:text-fg"
            >
              Voir le site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = project.images.length;

  const go = useCallback(
    (delta: number) => {
      setDirection(delta);
      setIndex((i) => (i + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (total > 1 && e.key === "ArrowRight") go(1);
      if (total > 1 && e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [go, onClose, total]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-xl"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[2rem] border border-line-strong bg-surface shadow-[0_50px_150px_-20px_rgba(0,0,0,1)] sm:rounded-[2rem] lg:flex-row"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="glass absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Gallery */}
        <div className="flex shrink-0 flex-col bg-ink lg:w-[64%]">
          <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:flex-1">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d >= 0 ? 60 : -60 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d >= 0 ? -60 : 60 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: EASE }}
                drag={total > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                className="absolute inset-0 p-4 md:p-8"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={project.images[index]}
                    alt={`${project.title} - ${index + 1}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 64vw"
                    className="pointer-events-none object-contain select-none"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Capture précédente"
                  className="glass absolute top-1/2 left-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10 sm:inline-flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Capture suivante"
                  className="glass absolute top-1/2 right-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10 sm:inline-flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <span
              aria-live="polite"
              className="glass absolute bottom-4 left-4 z-10 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
            >
              {index + 1} / {total}
            </span>
          </div>

          {total > 1 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-line px-4 py-3">
              {project.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Afficher la capture ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
                    i === index
                      ? "border-accent opacity-100"
                      : "border-line opacity-50 hover:opacity-90"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto border-t border-line p-7 md:p-10 lg:border-t-0 lg:border-l">
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
            {project.category}
          </p>
          <h2
            id="project-modal-title"
            className="mt-3 pr-10 text-3xl leading-tight font-semibold tracking-[-0.03em] text-fg"
          >
            {project.title}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">{project.description}</p>

          <h3 className="mt-8 mb-3 text-xs font-medium tracking-[0.16em] text-subtle uppercase">
            Technologies
          </h3>
          <TechPills items={project.technologies} />

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Globe className="h-4 w-4" />
              Visiter le projet
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative px-5 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="projects-title"
          eyebrow="Projets en détail"
          title={
            <>
              Des produits pensés,{" "}
              <span className="text-subtle">conçus et livrés.</span>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              // First project is the hero tile; if the rest can't pair up evenly,
              // the last one also spans the full row so the grid stays balanced.
              featured={i === 0 || (i === projects.length - 1 && (projects.length - 1) % 2 === 1)}
              onOpen={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.title} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
