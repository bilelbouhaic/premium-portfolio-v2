"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Images, X } from "lucide-react";
import { categoryLabels, projects, type CategoryKey, type Project } from "../data/portfolio";
import { useLocale } from "./i18n";
import { EASE, Reveal, SectionHeader } from "./motion";
import { ProjectArt } from "./project-art";
import { useMediaQuery } from "./use-media-query";

const ALL = "all";

function TechPills({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  const { t } = useLocale();
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={t.projects.stack}>
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-muted">
          {t}
        </li>
      ))}
      {rest > 0 && (
        <li className="rounded-full border border-line px-2.5 py-1 text-xs text-subtle">+{rest}</li>
      )}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t, locale } = useLocale();
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-apple)] active:scale-[0.985] md:hover:-translate-y-1 md:hover:border-line-strong md:hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[1700/1120] overflow-hidden border-b border-line">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-apple)] md:group-hover:scale-[1.04]">
          <ProjectArt art={project.art} />
        </div>
        <span className="glass absolute top-3.5 left-3.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium tracking-wide text-fg">
          {categoryLabels[project.category][locale]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.025em] text-fg">
          {project.name}
        </h3>
        <p className="mt-1 text-[15px] text-muted">{project.tagline[locale]}</p>
        <p className="mt-4 line-clamp-3 text-[14px] leading-relaxed text-subtle">{project.description[locale]}</p>

        <div className="mt-5">
          <TechPills items={project.technologies} max={4} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <button
            type="button"
            onClick={onOpen}
            aria-label={t.projects.exploreLabel(project.name)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-4 py-2 text-[14px] font-medium text-fg transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-white/[0.14]"
          >
            {t.projects.explore}
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
          <div className="flex items-center gap-3 text-[13px] text-subtle">
            {project.images.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                {project.images.length}
                <span className="sr-only"> {t.projects.shots}</span>
              </span>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.projects.visitLabel(project.name)}
                className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:text-fg"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Detail — bottom sheet on mobile, centred panel on desktop          */
/* ------------------------------------------------------------------ */

function Gallery({ project }: { project: Project }) {
  // No screenshots yet: show the illustrated cover instead of an empty carousel.
  if (project.images.length === 0) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-ink p-3 md:p-8 lg:aspect-auto lg:h-full">
        <div className="aspect-[640/420] max-h-full w-full overflow-hidden rounded-2xl border border-line">
          <ProjectArt art={project.art} />
        </div>
      </div>
    );
  }
  return <ScreenshotGallery project={project} />;
}

function ScreenshotGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const total = project.images.length;
  const { t } = useLocale();

  const go = useCallback(
    (delta: number) => {
      setDirection(delta);
      setIndex((i) => (i + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (total < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, total]);

  return (
    <div className="flex flex-col bg-ink lg:h-full">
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
              if (info.offset.x < -50) go(1);
              else if (info.offset.x > 50) go(-1);
            }}
            className="absolute inset-0 p-3 md:p-8"
          >
            <div className="relative h-full w-full">
              <Image
                src={project.images[index]}
                alt={`${project.name} — ${index + 1}`}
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
              aria-label={t.projects.prev}
              className="glass absolute top-1/2 left-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10 md:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.projects.next}
              className="glass absolute top-1/2 right-3 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10 md:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <span
          aria-live="polite"
          className="glass absolute right-3 bottom-3 z-10 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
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
              aria-label={t.projects.showShot(i + 1)}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-11 w-[4.5rem] shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
                i === index ? "border-accent opacity-100" : "border-line opacity-50 hover:opacity-90"
              }`}
            >
              <Image src={img} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragControls = useDragControls();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const { t, locale } = useLocale();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-sheet-title"
        initial={isDesktop ? { opacity: 0, y: 30, scale: 0.97 } : { y: "100%" }}
        animate={isDesktop ? { opacity: 1, y: 0, scale: 1 } : { y: 0 }}
        exit={isDesktop ? { opacity: 0, y: 20, scale: 0.98 } : { y: "100%" }}
        transition={isDesktop ? { duration: 0.5, ease: EASE } : { type: "spring", damping: 34, stiffness: 320 }}
        drag={isDesktop ? false : "y"}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose();
        }}
        className="relative flex h-[94dvh] w-full flex-col overflow-hidden rounded-t-[2rem] border border-b-0 border-line-strong bg-surface shadow-[0_-20px_80px_rgba(0,0,0,0.8)] lg:h-[min(86vh,760px)] lg:max-w-6xl lg:flex-row lg:rounded-[2rem] lg:border-b"
      >
        {/* Grabber (mobile) — drag down to dismiss */}
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="flex shrink-0 cursor-grab touch-none justify-center pt-2.5 pb-2 lg:hidden"
          aria-hidden="true"
        >
          <span className="h-1.5 w-10 rounded-full bg-white/25" />
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.projects.close}
          className="glass absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-white/10 lg:top-4 lg:right-4"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-hidden">
          {/* Mobile header sits above the gallery, like an App Store page */}
          <header
            onPointerDown={(e) => !isDesktop && dragControls.start(e)}
            className="flex items-center gap-4 px-5 pt-1 pb-5 lg:hidden"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-line">
              <div className="absolute inset-0 scale-[1.9]">
                <ProjectArt art={project.art} />
              </div>
            </div>
            <div className="min-w-0 pr-10">
              <p className="text-[11px] font-medium tracking-[0.14em] text-accent uppercase">
                {categoryLabels[project.category][locale]}
              </p>
              <p className="truncate text-xl font-semibold tracking-tight text-fg">{project.name}</p>
              <p className="truncate text-[13px] text-muted">{project.tagline[locale]}</p>
            </div>
          </header>

          <div className="shrink-0 lg:w-[62%]">
            <Gallery project={project} />
          </div>

          <div className="flex flex-col p-6 pb-[max(2rem,env(safe-area-inset-bottom))] md:p-8 lg:flex-1 lg:overflow-y-auto lg:border-l lg:border-line lg:p-10">
            <p className="hidden text-xs font-medium tracking-[0.16em] text-accent uppercase lg:block">
              {categoryLabels[project.category][locale]}
            </p>
            <h2
              id="project-sheet-title"
              className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-fg max-lg:sr-only lg:mt-3 lg:pr-10 lg:text-3xl"
            >
              {project.name}
              <span className="mt-1 block text-lg font-normal tracking-tight text-muted lg:text-xl">
                {project.tagline[locale]}
              </span>
            </h2>

            <h3 className="mb-2 text-xs font-medium tracking-[0.16em] text-subtle uppercase lg:mt-7">{t.projects.overview}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{project.description[locale]}</p>

            <h3 className="mt-7 mb-3 text-xs font-medium tracking-[0.16em] text-subtle uppercase">{t.projects.stack}</h3>
            <TechPills items={project.technologies} />

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-[15px] font-medium text-ink transition-transform duration-300 active:scale-[0.98] sm:w-fit lg:hover:scale-[1.03]"
              >
                <Globe className="h-4 w-4" />
                {t.projects.visit}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState<CategoryKey | typeof ALL>(ALL);
  const { t, locale } = useLocale();
  const [slide, setSlide] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setSelected(null), []);

  const categories = useMemo<(CategoryKey | typeof ALL)[]>(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );
  const visible = useMemo(
    () => (filter === ALL ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const choose = (c: CategoryKey | typeof ALL) => {
    setFilter(c);
    setSlide(0);
    railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  // Track the centred card in the mobile carousel for the page dots.
  const onRailScroll = () => {
    const rail = railRef.current;
    if (!rail || !rail.firstElementChild) return;
    const card = rail.firstElementChild as HTMLElement;
    const step = card.offsetWidth + 12;
    setSlide(Math.min(visible.length - 1, Math.round(rail.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const rail = railRef.current;
    const card = rail?.children[i] as HTMLElement | undefined;
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - rail.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader
          id="projects-title"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
        />
      </div>

      {/* Filters */}
      <Reveal className="mx-auto max-w-6xl md:px-8">
        <div
          role="tablist"
          aria-label={t.projects.filterLabel}
          className="no-scrollbar -mt-4 mb-8 flex gap-2 overflow-x-auto px-5 md:mb-12 md:flex-wrap md:px-0"
        >
          {categories.map((c) => {
            const active = c === filter;
            const count = c === ALL ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => choose(c)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[14px] whitespace-nowrap transition-colors duration-300 ${
                  active ? "text-ink" : "border border-line text-muted hover:text-fg"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {c === ALL ? t.projects.all : categoryLabels[c][locale]}
                <span className={`ml-1.5 text-[12px] ${active ? "text-ink/60" : "text-subtle"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Cards — swipeable rail on mobile, grid from tablet up */}
      <div className="mx-auto max-w-6xl md:px-8">
        <div
          ref={railRef}
          onScroll={onRailScroll}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
                className="w-[84%] max-w-[380px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <ProjectCard project={project} onOpen={() => setSelected(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Page dots (mobile) */}
        {visible.length > 1 && (
          <div className="mt-6 flex justify-center gap-2 md:hidden">
            {visible.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t.projects.goTo(i + 1)}
                aria-current={i === slide ? "true" : undefined}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ease-[var(--ease-apple)] ${
                    i === slide ? "w-6 bg-fg" : "w-1.5 bg-white/25"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && <ProjectSheet key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
