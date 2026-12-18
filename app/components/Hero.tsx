"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";
import profilePic from "../assets/profile.jpg";
import { profile } from "../data/portfolio";
import { EASE, fadeUp, stagger } from "./motion";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { useLocale } from "./i18n";
import { useMediaQuery } from "./use-media-query";

const socials = [
  {
    href: profile.socials.github,
    label: "GitHub",
    Icon: GitHubIcon,
    external: true,
  },
  {
    href: profile.socials.linkedin,
    label: "LinkedIn",
    Icon: LinkedInIcon,
    external: true,
  },
  {
    href: `mailto:${profile.email}`,
    label: "Email",
    Icon: Mail,
    external: false,
  },
];

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
    </span>
  );
}

export default function Hero() {
  const { t } = useLocale();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative flex items-center overflow-hidden px-5 pt-20 pb-6 md:px-8 md:pt-28 md:pb-12 lg:min-h-[88svh] lg:pb-16"
    >
      {/* Ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] bg-[radial-gradient(70%_50%_at_75%_15%,rgba(41,151,255,0.16),transparent_70%)]"
      />

      <motion.div
        // Scroll fade/parallax only on desktop: on phones the hero is read while scrolling.
        style={isDesktop ? { opacity: contentOpacity } : undefined}
        className="relative mx-auto grid w-full max-w-6xl items-center lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"
      >
        {/* Copy */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.08, 0.1)}
        >
          <h1 className="text-[clamp(3.4rem,15vw,6.75rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="text-titanium block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
              >
                {first}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="text-titanium block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.27 }}
              >
                {last}
                <span className="text-accent">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-[1.375rem] font-medium tracking-tight text-fg md:mt-7 md:text-3xl"
          >
            {t.hero.role}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-2.5 max-w-md text-[17px] leading-relaxed font-light text-muted md:mt-3 md:text-xl"
          >
            {t.hero.pitch}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-[13px] text-subtle md:mt-4 md:text-[14px]"
          >
            {t.hero.education}
          </motion.p>

          {/* CTAs — side by side on phones, like app action buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:items-center md:mt-10"
          >
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-accent px-4 text-[14px] font-medium whitespace-nowrap text-white transition-all duration-300 hover:bg-[#0077ed] hover:shadow-[0_8px_30px_rgba(41,151,255,0.35)] active:scale-[0.97] sm:px-7 sm:text-[15px]"
            >
              {t.hero.ctaWork}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.cv.href}
              download={profile.cv.fileName}
              className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-line-strong bg-white/[0.03] px-4 text-[14px] font-medium whitespace-nowrap text-fg transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06] active:scale-[0.97] sm:px-7 sm:text-[15px]"
            >
              {t.hero.ctaCv}
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          {/* Call + socials */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6 sm:justify-start sm:gap-6 sm:border-0 md:mt-10 md:pt-0"
          >
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4"
            >
              <Phone className="h-4 w-4" />
              {t.hero.call}
            </a>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-line-strong sm:block"
            />
            <div className="flex items-center gap-2">
              {socials.map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-white/[0.05] hover:text-fg active:scale-[0.92]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait — above the copy on phones, right column on desktop */}
        <motion.div
          style={isDesktop ? { y: portraitY, scale: portraitScale } : undefined}
          className="order-first mx-auto mb-8 w-full max-w-[280px] sm:max-w-[320px] lg:order-none lg:mb-0 lg:max-w-[400px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(41,151,255,0.22),transparent)] blur-2xl"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-line-strong bg-elevated shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
              <Image
                src={profilePic}
                alt={t.hero.portraitAlt}
                fill
                placeholder="blur"
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 400px"
                className="object-cover object-[50%_42%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2.5rem] ring-1 ring-white/10 ring-inset"
              />
            </div>

            {/* Current position — a glass caption docked on the portrait */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
              className="glass absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-[1.75rem] border border-white/10 py-2.5 pr-3 pl-3.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] lg:inset-x-4 lg:bottom-4 lg:py-3"
            >
              <LiveDot />
              <div className="min-w-0 leading-tight">
                <p className="text-[13px] font-medium tracking-[-0.01em] text-fg lg:text-[14px]">
                  {t.hero.status}
                </p>
                <p className="mt-0.5 text-[12px] text-muted lg:text-[13px]">
                  {t.hero.statusRole}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label={t.hero.scroll}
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
