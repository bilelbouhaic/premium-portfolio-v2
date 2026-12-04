"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";
import profilePic from "../assets/b.png";
import { profile } from "../data/portfolio";
import { EASE, fadeUp, stagger } from "./motion";
import { GitHubIcon, LinkedInIcon } from "./icons";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [first, last] = profile.name.split(" ");

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-28 pb-20 md:px-8 md:pt-32"
    >
      {/* Ambient light — a single, quiet spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] bg-[radial-gradient(60%_50%_at_70%_20%,rgba(41,151,255,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,#000)]"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"
      >
        {/* Copy */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.09, 0.15)}
          className="order-2 lg:order-1"
        >
          <motion.div
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-3 text-[13px] text-muted backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            {profile.currentPosition}
          </motion.div>

          <h1 className="text-[clamp(3.25rem,9vw,6.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="text-titanium block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
              >
                {first}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="text-titanium block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.32 }}
              >
                {last}
                <span className="text-accent">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 text-2xl font-light tracking-tight text-fg md:text-3xl"
          >
            {profile.role}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-2 text-[15px] text-subtle">
            {profile.education}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg leading-relaxed font-light text-muted"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-white transition-all duration-300 hover:bg-[#0077ed] hover:shadow-[0_8px_30px_rgba(41,151,255,0.35)] active:scale-[0.98]"
            >
              Voir mes projets
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.cv.href}
              download={profile.cv.fileName}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-[15px] font-medium text-fg transition-all duration-300 hover:border-white/30 hover:bg-white/[0.04] active:scale-[0.98]"
            >
              Télécharger mon CV
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <a
              href={`tel:${profile.phone}`}
              className="group inline-flex items-center gap-2 text-[15px] text-accent hover:underline hover:underline-offset-4"
            >
              <Phone className="h-4 w-4" />
              Appelez moi !
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-line-strong sm:block" />
            <div className="flex items-center gap-2">
              <span className="mr-2 text-xs font-medium tracking-[0.18em] text-subtle uppercase">
                Me suivre
              </span>
              {[
                { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon, external: true },
                { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail, external: false },
              ].map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-white/[0.05] hover:text-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-2 lg:max-w-[440px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(82,116,255,0.35),transparent)] blur-2xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-line-strong bg-elevated shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
              <Image
                src={profilePic}
                alt={`Portrait de ${profile.name}`}
                fill
                priority
                placeholder="blur"
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 440px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2.5rem] ring-1 ring-white/10 ring-inset"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Faire défiler vers la suite"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-line-strong p-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-muted"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
