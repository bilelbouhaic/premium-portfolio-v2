"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { Reveal } from "./motion";
import { GitHubIcon, LinkedInIcon } from "./icons";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Adresse copiée" : "Copier l'adresse e-mail"}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "ok" : "copy"}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.2 }}
        >
          {copied ? <Check className="h-4 w-4 text-live" /> : <Copy className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

const socials = [
  { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden px-5 py-28 md:px-8 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(41,151,255,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-4 text-sm font-medium tracking-wide text-accent">Me Contacter</p>
          <h2
            id="contact-title"
            className="text-titanium text-5xl leading-[1] font-semibold tracking-[-0.045em] sm:text-6xl md:text-8xl"
          >
            Parlons de votre projet.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg font-light text-muted md:text-xl">
            {profile.availability}
          </p>
        </Reveal>

        {/* Email */}
        <Reveal delay={0.1} className="mt-14">
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-subtle uppercase">
            Écrivez-moi directement
          </p>
          <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-card p-2 pl-6">
            <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <a
              href={`mailto:${profile.email}`}
              className="truncate text-lg font-medium tracking-tight text-fg transition-colors hover:text-accent sm:text-2xl"
            >
              {profile.email}
            </a>
            <CopyEmail />
          </div>
        </Reveal>

        {/* Actions */}
        <Reveal delay={0.18} className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${profile.phone}`}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-white transition-all duration-300 hover:bg-[#0077ed] hover:shadow-[0_8px_30px_rgba(41,151,255,0.35)] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            Appelez moi ! <span className="font-normal text-white/75">{profile.phoneDisplay}</span>
          </a>
          <a
            href={profile.cv.href}
            download={profile.cv.fileName}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 text-[15px] font-medium text-fg transition-all duration-300 hover:border-white/30 hover:bg-white/[0.04] active:scale-[0.98]"
          >
            Télécharger mon CV
            <Download className="h-4 w-4" />
          </a>
        </Reveal>

        {/* Socials */}
        <Reveal delay={0.24} className="mt-16">
          <p className="mb-5 text-xs font-medium tracking-[0.18em] text-subtle uppercase">
            Me suivre sur les réseaux
          </p>
          <ul className="flex flex-wrap justify-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-5 py-3 text-[15px] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-5 py-3 text-[15px] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
              >
                <Mail className="h-[18px] w-[18px]" />
                Email
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-[13px] text-subtle">© 2026 Bouhaic Mehdi — Fait avec passion</p>
        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[13px] text-subtle transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-fg"
        >
          Haut de page
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
