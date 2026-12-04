"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Download, House, Layers, LayoutGrid, MessageCircle } from "lucide-react";
import { navLinks, profile, type UI } from "../data/portfolio";
import { LanguageSwitch, useLocale } from "./i18n";

/** Sections watched for the active state, in page order. */
const SECTION_IDS = ["top", "about", "projects", "skills", "experience", "contact"] as const;

/** Mobile tab bar — five tabs, iOS-style. "Accueil" covers hero + about. */
const TABS: { href: string; key: keyof UI["nav"]; Icon: typeof House; match: string[] }[] = [
  { href: "#top", key: "home", Icon: House, match: ["top", "about"] },
  { href: "#projects", key: "projects", Icon: LayoutGrid, match: ["projects"] },
  { href: "#skills", key: "skills", Icon: Layers, match: ["skills"] },
  { href: "#experience", key: "experience", Icon: Briefcase, match: ["experience"] },
  { href: "#contact", key: "contact", Icon: MessageCircle, match: ["contact"] },
];

function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export default function Nav() {
  const scrolled = useScrolled();
  const active = useActiveSection();
  const { t } = useLocale();

  return (
    <>
      {/* Top bar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-500 ease-[var(--ease-apple)] ${
          scrolled ? "glass border-b border-line" : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label={t.nav.mainLabel}
          className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:h-16 md:px-8"
        >
          <a href="#top" className="text-[15px] font-semibold tracking-tight text-fg">
            {profile.name}
            <span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t.nav[link.key]}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitch id="top" />
            <a
              href="#contact"
              className="hidden rounded-full bg-fg px-4 py-1.5 text-[13px] font-medium whitespace-nowrap text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98] md:inline-flex"
            >
              {t.nav.cta}
            </a>
            {/* Mobile: CV shortcut */}
            <a
              href={profile.cv.href}
              download={profile.cv.fileName}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white/[0.04] px-3 py-1.5 text-[13px] font-medium text-fg active:scale-[0.96] md:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              {t.nav.cv}
            </a>
          </div>
        </nav>
      </header>

      {/* Mobile tab bar */}
      <nav
        aria-label={t.nav.mobileLabel}
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <motion.ul
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 26, stiffness: 260, delay: 0.6 }}
          className="glass mx-auto flex max-w-md items-stretch justify-between rounded-[1.75rem] border border-line-strong p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
        >
          {TABS.map(({ href, key, Icon, match }) => {
            const isActive = match.includes(active);
            return (
              <li key={href} className="flex-1">
                <a
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-1 rounded-[1.35rem] py-2 text-[10.5px] font-medium tracking-tight transition-colors duration-300 active:scale-[0.92] ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 -z-10 rounded-[1.35rem] bg-white/[0.09]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon className="h-[22px] w-[22px]" strokeWidth={isActive ? 2.1 : 1.7} />
                  {t.nav[key] as string}
                </a>
              </li>
            );
          })}
        </motion.ul>
      </nav>
    </>
  );
}
