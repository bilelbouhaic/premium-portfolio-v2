"use client";

import { useId, type ReactNode } from "react";

/*
 * Illustrated cover art for each project, drawn as SVG so it stays crisp,
 * weighs nothing, and shares one visual language with the rest of the site:
 * a dark canvas, one tinted glow, and a stylised device showing what the
 * product does. Canvas is 640×420 (same ratio as the original thumbnails).
 */

export type ArtKey =
  | "sonatrach"
  | "casnos"
  | "retain"
  | "loshmedia"
  | "evolveflows"
  | "douzepile"
  | "haddar"
  | "gigafitness";

const W = 640;
const H = 420;
const INK = "#f5f5f7";
const MUTED = "#8e8e93";
const CARD = "#1c1c1f";
const STROKE = "rgba(255,255,255,0.08)";
const FONT = "var(--font-geist-sans), -apple-system, system-ui, sans-serif";

function useIds() {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return {
    glow: `glow-${raw}`,
    grid: `grid-${raw}`,
    shadow: `shadow-${raw}`,
    fade: `fade-${raw}`,
    hue: `hue-${raw}`,
  };
}

function Canvas({
  hue,
  label,
  children,
}: {
  hue: string;
  label: string;
  children: (ids: ReturnType<typeof useIds>) => ReactNode;
}) {
  const ids = useIds();
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      style={{ fontFamily: FONT }}
    >
      <defs>
        <radialGradient id={ids.glow} cx="50%" cy="100%" r="75%">
          <stop offset="0%" stopColor={hue} stopOpacity="0.38" />
          <stop offset="55%" stopColor={hue} stopOpacity="0.08" />
          <stop offset="100%" stopColor={hue} stopOpacity="0" />
        </radialGradient>
        <pattern id={ids.grid} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        </pattern>
        <filter id={ids.shadow} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity="0.65" />
        </filter>
        <linearGradient id={ids.fade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hue} stopOpacity="0.55" />
          <stop offset="100%" stopColor={hue} stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={ids.hue} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={hue} />
          <stop offset="100%" stopColor={hue} stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#0b0b0d" />
      <rect width={W} height={H} fill={`url(#${ids.grid})`} />
      <rect width={W} height={H} fill={`url(#${ids.glow})`} />
      {children(ids)}
    </svg>
  );
}

function Browser({
  x,
  y,
  w,
  h,
  url,
  shadow,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  url: string;
  shadow: string;
  children?: ReactNode;
}) {
  return (
    <g filter={`url(#${shadow})`}>
      <rect x={x} y={y} width={w} height={h} rx="14" fill="#141416" stroke="rgba(255,255,255,0.12)" />
      <rect x={x} y={y} width={w} height="30" rx="14" fill="#1a1a1d" />
      <rect x={x} y={y + 16} width={w} height="14" fill="#1a1a1d" />
      <line x1={x} y1={y + 30} x2={x + w} y2={y + 30} stroke={STROKE} />
      {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
        <circle key={c} cx={x + 18 + i * 14} cy={y + 15} r="4" fill={c} opacity="0.85" />
      ))}
      <rect x={x + w / 2 - 80} y={y + 8} width="160" height="14" rx="7" fill="rgba(255,255,255,0.06)" />
      <text x={x + w / 2} y={y + 18.5} textAnchor="middle" fontSize="8.5" fill={MUTED}>
        {url}
      </text>
      {children}
    </g>
  );
}

function Phone({
  x,
  y,
  w,
  h,
  shadow,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  shadow: string;
  children?: ReactNode;
}) {
  return (
    <g filter={`url(#${shadow})`}>
      <rect x={x} y={y} width={w} height={h} rx="34" fill="#1d1d20" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="29" fill="#0e0e10" />
      <rect x={x + w / 2 - 26} y={y + 14} width="52" height="15" rx="7.5" fill="#000" />
      {children}
    </g>
  );
}

function Pill({
  x,
  y,
  text,
  color,
  w,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  w: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="18" rx="9" fill={color} fillOpacity="0.16" />
      <text x={x + w / 2} y={y + 12.5} textAnchor="middle" fontSize="9" fontWeight="600" fill={color}>
        {text}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Sonatrach — tax calculation & fiscal analytics dashboard            */
/* ------------------------------------------------------------------ */

function SonatrachArt() {
  const hue = "#ff9f43";
  const bars = [70, 96, 82, 120, 104, 138, 126, 150, 142];
  return (
    <Canvas hue={hue} label="Illustration : tableau de bord de calcul fiscal et d'analyse">
      {(ids) => (
        <>
          <Browser x={64} y={44} w={512} h={336} url="fiscalite.sonatrach" shadow={ids.shadow}>
            {/* Sidebar */}
            <rect x={64} y={74} width={118} height={306} fill="rgba(255,255,255,0.02)" />
            <rect x={74} y={90} width={98} height={24} rx="7" fill={hue} />
            <text x={88} y={106} fontSize="10" fontWeight="600" fill="#1a1205">
              Calcul taxe
            </text>
            {["Redevance", "Taxe TRP", "Production", "Fiscalité", "Marché"].map((t, i) => (
              <g key={t}>
                <rect x={84} y={130 + i * 30} width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.22)" />
                <text x={100} y={138.5 + i * 30} fontSize="9.5" fill={MUTED}>
                  {t}
                </text>
              </g>
            ))}
            {/* Header */}
            <text x={200} y={104} fontSize="16" fontWeight="600" fill={INK}>
              Analyse de la fiscalité
            </text>
            {/* KPI cards */}
            {[
              { l: "Redevance", v: "12,4 Md" },
              { l: "Taxe TRP", v: "8,1 Md" },
              { l: "Taux de change", v: "0,6" },
            ].map((k, i) => (
              <g key={k.l}>
                <rect x={200 + i * 122} y={118} width="110" height="60" rx="10" fill={CARD} stroke={STROKE} />
                <text x={212 + i * 122} y={138} fontSize="9" fill={MUTED}>
                  {k.l}
                </text>
                <text x={212 + i * 122} y={163} fontSize="18" fontWeight="600" fill={INK}>
                  {k.v}
                </text>
              </g>
            ))}
            {/* Chart */}
            <rect x={200} y={190} width={354} height={174} rx="10" fill={CARD} stroke={STROKE} />
            <text x={214} y={210} fontSize="10" fontWeight="600" fill={INK}>
              Évolution fiscale
            </text>
            <Pill x={482} y={199} w={60} text="2024" color={hue} />
            {[0, 1, 2].map((i) => (
              <line key={i} x1={214} x2={540} y1={250 + i * 34} y2={250 + i * 34} stroke={STROKE} />
            ))}
            {bars.map((b, i) => (
              <rect
                key={i}
                x={222 + i * 35}
                y={352 - b * 0.82}
                width="20"
                height={b * 0.82}
                rx="5"
                fill={`url(#${ids.fade})`}
              />
            ))}
            <path
              d="M232 300 C 270 290, 290 268, 327 272 S 400 240, 432 236 S 505 206, 512 214"
              fill="none"
              stroke={INK}
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx={512} cy={214} r="4" fill={INK} />
          </Browser>
          {/* Floating report card */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={30} y={300} width={170} height={64} rx="14" fill="#1d1d20" stroke="rgba(255,255,255,0.12)" />
            <circle cx={58} cy={332} r="14" fill={hue} fillOpacity="0.18" />
            <path d="M51 332 l5 5 l9 -10" fill="none" stroke={hue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x={80} y={328} fontSize="11" fontWeight="600" fill={INK}>
              Bilan généré
            </text>
            <text x={80} y={344} fontSize="9" fill={MUTED}>
              Rapport SSRS · PDF
            </text>
          </g>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  CASNOS — real-time monitoring of online services                    */
/* ------------------------------------------------------------------ */

function CasnosArt() {
  const hue = "#30d158";
  const rows = [
    { n: "Affiliation en ligne", s: "Actif", c: hue },
    { n: "Déclaration annuelle", s: "Actif", c: hue },
    { n: "Paiement des cotisations", s: "Lent", c: "#ff9f0a" },
    { n: "Attestation d'affiliation", s: "Actif", c: hue },
    { n: "Espace adhérent", s: "Panne", c: "#ff453a" },
  ];
  const spark = (i: number) =>
    i === 4
      ? "M0 6 L10 5 L20 7 L30 6 L40 18 L50 18 L60 18"
      : i === 2
        ? "M0 10 L10 7 L20 12 L30 9 L40 13 L50 8 L60 11"
        : "M0 9 L10 8 L20 9 L30 7 L40 8 L50 7 L60 8";
  return (
    <Canvas hue={hue} label="Illustration : supervision en temps réel des services en ligne">
      {(ids) => (
        <>
          <Browser x={56} y={44} w={528} h={326} url="supervision.casnos" shadow={ids.shadow}>
            <text x={80} y={102} fontSize="16" fontWeight="600" fill={INK}>
              Services en ligne
            </text>
            <text x={80} y={118} fontSize="9.5" fill={MUTED}>
              Disponibilité et performances
            </text>
            <rect x={474} y={90} width={88} height={22} rx="11" fill={hue} fillOpacity="0.14" />
            <circle cx={489} cy={101} r="3.5" fill={hue}>
              <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <text x={498} y={104.5} fontSize="9.5" fontWeight="600" fill={hue}>
              Temps réel
            </text>
            {rows.map((r, i) => (
              <g key={r.n}>
                <rect x={80} y={132 + i * 44} width={480} height={36} rx="9" fill={CARD} stroke={STROKE} />
                <circle cx={98} cy={150 + i * 44} r="4.5" fill={r.c} />
                <text x={112} y={153.5 + i * 44} fontSize="10.5" fill={INK}>
                  {r.n}
                </text>
                <path
                  d={spark(i)}
                  transform={`translate(372 ${140 + i * 44})`}
                  fill="none"
                  stroke={r.c}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <Pill x={492} y={141 + i * 44} w={54} text={r.s} color={r.c} />
              </g>
            ))}
          </Browser>
          {/* Alert toast */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={366} y={334} width={236} height={62} rx="16" fill="#1f1f22" stroke="rgba(255,255,255,0.12)" />
            <circle cx={396} cy={365} r="15" fill="#ff453a" fillOpacity="0.18" />
            <path
              d="M390 369 h12 l-1.5 -2 v-5 a4.5 4.5 0 0 0 -9 0 v5 z M394 371.5 a2 2 0 0 0 4 0"
              fill="none"
              stroke="#ff453a"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <text x={420} y={361} fontSize="11" fontWeight="600" fill={INK}>
              Interruption détectée
            </text>
            <text x={420} y={377} fontSize="9" fill={MUTED}>
              Alerte envoyée par e-mail
            </text>
          </g>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  Retain — loyalty-card wallet + retailer dashboard                   */
/* ------------------------------------------------------------------ */

function RetainArt() {
  const hue = "#bf5af2";
  return (
    <Canvas hue={hue} label="Illustration : portefeuille mobile de cartes de fidélité et tableau de bord commerçant">
      {(ids) => (
        <>
          {/* Retailer dashboard */}
          <Browser x={250} y={64} w={350} h={276} url="dashboard.retain" shadow={ids.shadow}>
            <text x={350} y={118} fontSize="14" fontWeight="600" fill={INK}>
              Campagnes
            </text>
            {[
              { l: "Clients fidèles", v: "1 248" },
              { l: "Visites / mois", v: "3 960" },
            ].map((k, i) => (
              <g key={k.l}>
                <rect x={350 + i * 120} y={130} width="108" height="52" rx="10" fill={CARD} stroke={STROKE} />
                <text x={362 + i * 120} y={148} fontSize="8.5" fill={MUTED}>
                  {k.l}
                </text>
                <text x={362 + i * 120} y={170} fontSize="16" fontWeight="600" fill={INK}>
                  {k.v}
                </text>
              </g>
            ))}
            <rect x={350} y={194} width={228} height={130} rx="10" fill={CARD} stroke={STROKE} />
            <path d="M362 300 C 395 290, 410 262, 440 266 S 495 228, 520 232 S 556 206, 566 208 L566 312 L362 312 Z" fill={`url(#${ids.fade})`} />
            <path d="M362 300 C 395 290, 410 262, 440 266 S 495 228, 520 232 S 556 206, 566 208" fill="none" stroke={hue} strokeWidth="2" />
            <text x={362} y={214} fontSize="9.5" fontWeight="600" fill={INK}>
              Fidélisation
            </text>
          </Browser>
          {/* Phone wallet */}
          <Phone x={86} y={32} w={196} h={372} shadow={ids.shadow}>
            <text x={108} y={74} fontSize="17" fontWeight="700" fill={INK}>
              Wallet
            </text>
            <text x={108} y={90} fontSize="9" fill={MUTED}>
              Mes cartes de fidélité
            </text>
            {[
              { y: 104, c: "#5e5ce6" },
              { y: 128, c: "#ff375f" },
            ].map((c) => (
              <rect key={c.y} x={104} y={c.y} width={160} height={96} rx="14" fill={c.c} fillOpacity="0.85" />
            ))}
            <rect x={104} y={152} width={160} height={104} rx="14" fill={`url(#${ids.hue})`} />
            <text x={118} y={174} fontSize="11" fontWeight="700" fill="#fff">
              Carte fidélité
            </text>
            <text x={118} y={188} fontSize="8.5" fill="rgba(255,255,255,0.8)">
              7 / 10 tampons
            </text>
            {Array.from({ length: 10 }).map((_, i) => (
              <circle
                key={i}
                cx={124 + (i % 5) * 30}
                cy={210 + Math.floor(i / 5) * 24}
                r="8"
                fill={i < 7 ? "#fff" : "none"}
                fillOpacity={i < 7 ? 0.95 : 0}
                stroke="#fff"
                strokeOpacity="0.7"
                strokeWidth="1.4"
              />
            ))}
            {/* QR */}
            <rect x={136} y={276} width={96} height={96} rx="12" fill="#fff" />
            {Array.from({ length: 36 }).map((_, i) => {
              const on = [0, 1, 2, 5, 6, 7, 9, 12, 14, 15, 17, 20, 21, 23, 26, 28, 29, 30, 31, 33, 35].includes(i);
              return on ? (
                <rect key={i} x={146 + (i % 6) * 13} y={286 + Math.floor(i / 6) * 13} width="11" height="11" rx="2" fill="#111" />
              ) : null;
            })}
          </Phone>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  LoshMedia — B2B client-acquisition agency website                   */
/* ------------------------------------------------------------------ */

function LoshMediaArt() {
  const hue = "#2997ff";
  return (
    <Canvas hue={hue} label="Illustration : site vitrine d'une agence d'acquisition de clients B2B">
      {(ids) => (
        <>
          <Browser x={56} y={40} w={528} h={340} url="loshmedia.com" shadow={ids.shadow}>
            {/* Site nav */}
            <text x={78} y={98} fontSize="13" fontWeight="700" fill={INK}>
              LoshMedia
            </text>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={330 + i * 52} y={90} width="38" height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />
            ))}
            <rect x={494} y={84} width={70} height={20} rx="10" fill={INK} />
            <text x={529} y={97.5} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#111">
              Contact
            </text>
            {/* Hero copy */}
            <Pill x={78} y={128} w={112} text="Acquisition B2B" color={hue} />
            <text x={78} y={176} fontSize="25" fontWeight="700" fill={INK} letterSpacing="-0.5">
              Des clients,
            </text>
            <text x={78} y={206} fontSize="25" fontWeight="700" fill={INK} fillOpacity="0.45" letterSpacing="-0.5">
              pas des promesses.
            </text>
            <rect x={78} y={222} width={220} height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
            <rect x={78} y={236} width={170} height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
            <rect x={78} y={258} width={124} height={30} rx="15" fill={hue} />
            <text x={140} y={277} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff">
              Réserver un appel
            </text>
            {/* Cursor */}
            <path d="M190 280 l0 18 l5 -4.5 l3.5 7.5 l3 -1.4 l-3.4 -7.4 l6.6 -0.6 z" fill="#fff" stroke="#000" strokeWidth="1" />
            {/* Growth chart */}
            <rect x={366} y={128} width={196} height={164} rx="12" fill={CARD} stroke={STROKE} />
            <text x={380} y={150} fontSize="10" fontWeight="600" fill={INK}>
              Leads qualifiés
            </text>
            <path d="M532 146 l8 -8 m0 0 h-6 m6 0 v6" stroke={hue} strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {[38, 52, 46, 70, 84, 102, 122].map((b, i) => (
              <rect key={i} x={382 + i * 25} y={278 - b} width="15" height={b} rx="4" fill={i === 6 ? hue : `url(#${ids.fade})`} />
            ))}
            {/* Feature row */}
            {["Prospection", "Rendez-vous", "Résultats"].map((t, i) => (
              <g key={t}>
                <rect x={78 + i * 164} y={308} width={152} height={52} rx="10" fill={CARD} stroke={STROKE} />
                <circle cx={98 + i * 164} cy={334} r="9" fill={hue} fillOpacity="0.2" />
                <text x={114 + i * 164} y={337.5} fontSize="10" fill={INK}>
                  {t}
                </text>
              </g>
            ))}
          </Browser>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  EvolveFlows — AI automation workflows for Shopify stores            */
/* ------------------------------------------------------------------ */

function EvolveFlowsArt() {
  const hue = "#63e6be";
  const outs = [
    { y: 64, t: "E-mail client", s: "Envoyé" },
    { y: 178, t: "Stock mis à jour", s: "Synchronisé" },
    { y: 292, t: "Support 24/7", s: "Répondu" },
  ];
  return (
    <Canvas hue={hue} label="Illustration : workflow d'automatisation IA pour boutiques Shopify">
      {(ids) => (
        <>
          <style>{`
            .ef-flow { stroke-dasharray: 6 8; animation: ef-dash 1.4s linear infinite; }
            @keyframes ef-dash { to { stroke-dashoffset: -28; } }
            @media (prefers-reduced-motion: reduce) { .ef-flow { animation: none; } }
          `}</style>
          {/* Connectors */}
          <path className="ef-flow" d="M186 210 C 220 210, 222 210, 252 210" stroke={hue} strokeOpacity="0.8" strokeWidth="2" fill="none" />
          {outs.map((o) => (
            <path
              key={o.y}
              className="ef-flow"
              d={`M388 210 C 420 210, 420 ${o.y + 32}, 452 ${o.y + 32}`}
              stroke={hue}
              strokeOpacity="0.8"
              strokeWidth="2"
              fill="none"
            />
          ))}
          {/* Trigger node */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={36} y={170} width={150} height={80} rx="16" fill="#1a1a1d" stroke="rgba(255,255,255,0.12)" />
            <rect x={52} y={188} width={30} height={30} rx="9" fill="#95bf47" fillOpacity="0.2" />
            <path d="M60 200 h14 l-1.5 12 h-11 z M63 200 a4 4 0 0 1 8 0" fill="none" stroke="#95bf47" strokeWidth="1.8" strokeLinejoin="round" />
            <text x={92} y={200} fontSize="10.5" fontWeight="600" fill={INK}>
              Nouvelle
            </text>
            <text x={92} y={214} fontSize="10.5" fontWeight="600" fill={INK}>
              commande
            </text>
            <text x={52} y={238} fontSize="8.5" fill={MUTED}>
              Déclencheur Shopify
            </text>
          </g>
          {/* AI node */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={252} y={150} width={136} height={120} rx="22" fill="#1a1a1d" stroke={hue} strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx={320} cy={196} r="24" fill={hue} fillOpacity="0.16" />
            <path
              d="M320 180 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z"
              fill={hue}
            />
            <path d="M336 176 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 z" fill={hue} fillOpacity="0.7" />
            <text x={320} y={240} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>
              Agent IA
            </text>
            <text x={320} y={255} textAnchor="middle" fontSize="8.5" fill={MUTED}>
              OpenAI · Make.com
            </text>
          </g>
          {/* Output nodes */}
          {outs.map((o) => (
            <g key={o.t} filter={`url(#${ids.shadow})`}>
              <rect x={452} y={o.y} width={156} height={64} rx="14" fill="#1a1a1d" stroke="rgba(255,255,255,0.12)" />
              <circle cx={474} cy={o.y + 32} r="10" fill={hue} fillOpacity="0.18" />
              <path
                d={`M469 ${o.y + 32} l3.5 3.5 l6 -7`}
                fill="none"
                stroke={hue}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x={492} y={o.y + 29} fontSize="10.5" fontWeight="600" fill={INK}>
                {o.t}
              </text>
              <text x={492} y={o.y + 44} fontSize="8.5" fill={MUTED}>
                {o.s}
              </text>
            </g>
          ))}
          <Pill x={36} y={376} w={118} text="100 % automatisé" color={hue} />
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  12'Pile — beauty & wellness booking marketplace (Algeria)           */
/* ------------------------------------------------------------------ */

function DouzePileArt() {
  const hue = "#ff6fae";
  const SERIF = "Fraunces, Georgia, 'Times New Roman', serif";
  const cats = ["Barbershop", "Coiffure", "Spa", "Onglerie"];
  const slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
  return (
    <Canvas hue={hue} label="Illustration : plateforme de réservation de salons de beauté et barbiers en Algérie">
      {(ids) => (
        <>
          <Browser x={36} y={44} w={420} h={336} url="12pile.com" shadow={ids.shadow}>
            {/* Site nav */}
            <text x={56} y={100} fontSize="15" fontWeight="600" fill={INK} style={{ fontFamily: SERIF }}>
              12&apos;Pile
            </text>
            {[0, 1].map((i) => (
              <rect key={i} x={260 + i * 44} y={92} width="32" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
            ))}
            <rect x={354} y={84} width={82} height={22} rx="11" fill="none" stroke="rgba(255,255,255,0.25)" />
            <text x={395} y={98.5} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={INK}>
              Professionnels
            </text>
            {/* Hero copy */}
            <text x={56} y={146} fontSize="22" fontWeight="600" fill={INK} style={{ fontFamily: SERIF }}>
              Réservez coiffure,
            </text>
            <text x={56} y={172} fontSize="22" fontWeight="600" fill={INK} style={{ fontFamily: SERIF }}>
              barbier &amp; beauté,
            </text>
            <text x={56} y={198} fontSize="22" fontStyle="italic" fill={hue} style={{ fontFamily: SERIF }}>
              à l&apos;heure pile.
            </text>
            {/* Search bar */}
            <rect x={56} y={216} width={380} height={40} rx="20" fill={CARD} stroke="rgba(255,255,255,0.14)" />
            <circle cx={76} cy={236} r="5" fill="none" stroke={MUTED} strokeWidth="1.5" />
            <line x1={80} y1={240} x2={84} y2={244} stroke={MUTED} strokeWidth="1.5" strokeLinecap="round" />
            <text x={92} y={239.5} fontSize="9.5" fill={MUTED}>
              Que cherchez-vous ?
            </text>
            <line x1={230} y1={226} x2={230} y2={246} stroke={STROKE} />
            <text x={242} y={239.5} fontSize="9.5" fill={MUTED}>
              Alger
            </text>
            <rect x={354} y={221} width={78} height={30} rx="15" fill={INK} />
            <text x={393} y={239.5} textAnchor="middle" fontSize="9" fontWeight="600" fill="#111">
              Rechercher
            </text>
            {/* Category cards */}
            {cats.map((c, i) => (
              <g key={c}>
                <rect x={56 + i * 96} y={274} width={88} height={86} rx="10" fill={CARD} stroke={STROKE} />
                <text x={66 + i * 96} y={292} fontSize="7.5" fill={MUTED}>
                  0{i + 1} / 09
                </text>
                <circle cx={100 + i * 96} cy={316} r="12" fill={hue} fillOpacity={i === 0 ? 0.32 : 0.14} />
                <text x={66 + i * 96} y={350} fontSize="9.5" fontWeight="600" fill={INK}>
                  {c}
                </text>
              </g>
            ))}
          </Browser>
          {/* Booking app */}
          <Phone x={428} y={30} w={184} h={364} shadow={ids.shadow}>
            <text x={448} y={70} fontSize="13" fontWeight="600" fill={INK}>
              Salon Yasmine
            </text>
            <text x={448} y={84} fontSize="8.5" fill={MUTED}>
              Coiffure · Hydra, Alger
            </text>
            <rect x={446} y={96} width={148} height={40} rx="10" fill={CARD} stroke={STROKE} />
            <text x={456} y={113} fontSize="9" fontWeight="600" fill={INK}>
              Brushing
            </text>
            <text x={456} y={127} fontSize="8" fill={MUTED}>
              45 min
            </text>
            <text x={584} y={120} textAnchor="end" fontSize="9" fontWeight="600" fill={INK}>
              1 500 DA
            </text>
            <text x={448} y={158} fontSize="9" fontWeight="600" fill={INK}>
              Jeudi 14
            </text>
            {slots.map((t, i) => {
              const on = i === 2;
              return (
                <g key={t}>
                  <rect
                    x={446 + (i % 3) * 50}
                    y={166 + Math.floor(i / 3) * 32}
                    width="44"
                    height="24"
                    rx="8"
                    fill={on ? hue : "rgba(255,255,255,0.06)"}
                  />
                  <text
                    x={468 + (i % 3) * 50}
                    y={181.5 + Math.floor(i / 3) * 32}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={on ? 700 : 400}
                    fill={on ? "#1a0610" : MUTED}
                  >
                    {t}
                  </text>
                </g>
              );
            })}
            <rect x={446} y={316} width={148} height={30} rx="15" fill={INK} />
            <text x={520} y={334.5} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#111">
              Réserver
            </text>
          </Phone>
          {/* Reminder notification */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={300} y={306} width={176} height={54} rx="14" fill="#1d1d20" stroke="rgba(255,255,255,0.12)" />
            <circle cx={326} cy={333} r="13" fill={hue} fillOpacity="0.18" />
            <path d="M320 333 l4.5 4.5 l8 -9" fill="none" stroke={hue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x={346} y={329} fontSize="10" fontWeight="600" fill={INK}>
              RDV confirmé
            </text>
            <text x={346} y={344} fontSize="8.5" fill={MUTED}>
              Rappel jeudi à 10:00
            </text>
          </g>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  Boucherie Haddar — halal butcher & rotisserie website (FR / AR)     */
/* ------------------------------------------------------------------ */

function HaddarArt() {
  const hue = "#e5484d";
  const gold = "#d4a35a";
  const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
  const cuts = [
    { t: "Bœuf maturé", s: "Signature" },
    { t: "Agneau", s: "Aïd & fêtes" },
    { t: "Rôtisserie", s: "Maison" },
  ];
  return (
    <Canvas hue={hue} label="Illustration : site vitrine bilingue d'une boucherie halal et rôtisserie à Paris">
      {(ids) => (
        <>
          <Browser x={56} y={40} w={528} h={340} url="boucherie-haddar.fr" shadow={ids.shadow}>
            {/* Site nav */}
            <rect x={76} y={84} width={74} height={22} rx="6" fill={INK} />
            <text x={113} y={99} textAnchor="middle" fontSize="10" fontWeight="700" fill={hue} style={{ fontFamily: SERIF }}>
              Haddar
            </text>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={300 + i * 48} y={92} width="34" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
            ))}
            {/* Language switch FR / AR */}
            <rect x={452} y={84} width={60} height={22} rx="11" fill="rgba(255,255,255,0.06)" stroke={STROKE} />
            <rect x={455} y={87} width={26} height={16} rx="8" fill={INK} />
            <text x={468} y={98.5} textAnchor="middle" fontSize="8" fontWeight="700" fill="#111">
              FR
            </text>
            <text x={496} y={99} textAnchor="middle" fontSize="9" fill={MUTED}>
              ع
            </text>
            <rect x={520} y={84} width={44} height={22} rx="11" fill={hue} />
            <path d="M535 91 q0 7 7 9 l2 -2 l-3 -2 l-1 1 q-3 -1 -4 -4 l1 -1 l-2 -3 z" fill="#fff" />
            {/* Hero copy */}
            <Pill x={76} y={126} w={124} text="100 % halal certifié" color={gold} />
            <text x={76} y={174} fontSize="27" fontWeight="600" fill={INK} style={{ fontFamily: SERIF }}>
              L&apos;art de la viande,
            </text>
            <text x={76} y={206} fontSize="27" fontStyle="italic" fill={gold} style={{ fontFamily: SERIF }}>
              la noblesse du halal.
            </text>
            <rect x={76} y={222} width={230} height="6" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x={76} y={235} width={180} height="6" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x={76} y={254} width={124} height={28} rx="14" fill={hue} />
            <text x={138} y={272} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#fff">
              Nous trouver
            </text>
            <rect x={208} y={254} width={98} height={28} rx="14" fill="none" stroke="rgba(255,255,255,0.25)" />
            <text x={257} y={272} textAnchor="middle" fontSize="9.5" fill={INK}>
              Commander
            </text>
            {/* Signature card with flame */}
            <rect x={346} y={124} width={218} height={160} rx="12" fill={CARD} stroke={STROKE} />
            <circle cx={455} cy={192} r="46" fill={`url(#${ids.fade})`} />
            <path
              d="M455 160 c14 16 22 28 22 40 a22 22 0 0 1 -44 0 c0 -9 5 -16 10 -22 c1 8 4 12 8 13 c-2 -11 0 -21 4 -31 z"
              fill={hue}
            />
            <path d="M455 196 c6 7 9 12 9 17 a9 9 0 0 1 -18 0 c0 -6 4 -11 9 -17 z" fill={gold} />
            <text x={362} y={262} fontSize="11" fontWeight="600" fill={INK}>
              Rôtisserie maison
            </text>
            <text x={362} y={276} fontSize="8.5" fill={MUTED}>
              Poulets rôtis chaque jour
            </text>
            {/* Specialties row */}
            {cuts.map((c, i) => (
              <g key={c.t}>
                <rect x={76 + i * 164} y={302} width={152} height={58} rx="10" fill={CARD} stroke={STROKE} />
                <circle cx={98 + i * 164} cy={331} r="10" fill={i === 0 ? gold : hue} fillOpacity="0.2" />
                <circle cx={98 + i * 164} cy={331} r="3.5" fill={i === 0 ? gold : hue} />
                <text x={116 + i * 164} y={327} fontSize="10" fontWeight="600" fill={INK}>
                  {c.t}
                </text>
                <text x={116 + i * 164} y={341} fontSize="8.5" fill={MUTED}>
                  {c.s}
                </text>
              </g>
            ))}
          </Browser>
          {/* Floating Google rating */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={446} y={20} width={162} height={56} rx="14" fill="#1d1d20" stroke="rgba(255,255,255,0.12)" />
            <text x={462} y={55} fontSize="22" fontWeight="700" fill={INK}>
              4,5
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                transform={`translate(${502 + i * 15} 34)`}
                d="M6 0 l1.8 3.9 l4.2 .5 l-3.1 2.9 l.8 4.2 l-3.7 -2.1 l-3.7 2.1 l.8 -4.2 l-3.1 -2.9 l4.2 -.5 z"
                fill={i < 4 ? gold : "rgba(255,255,255,0.25)"}
              />
            ))}
            <text x={502} y={62} fontSize="8.5" fill={MUTED}>
              Avis Google
            </text>
          </g>
        </>
      )}
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/*  Giga Fitness — gym website with class plannings & pricing           */
/* ------------------------------------------------------------------ */

function GigaFitnessArt() {
  const hue = "#ffba00";
  const COND = "Oswald, 'Arial Narrow', Impact, sans-serif";
  const days = ["SAM", "DIM", "LUN", "MAR", "MER"];
  const slots = [
    [1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1],
    [1, 1, 0, 1, 1],
  ];
  return (
    <Canvas hue={hue} label="Illustration : site d'une salle de sport avec plannings, activités et tarifs">
      {(ids) => (
        <>
          <Browser x={40} y={40} w={420} h={340} url="gigafitness.dz" shadow={ids.shadow}>
            {/* Site nav */}
            <text x={60} y={98} fontSize="14" fontWeight="700" fill={INK} letterSpacing="1" style={{ fontFamily: COND }}>
              GIGA<tspan fill={hue}>FITNESS</tspan>
            </text>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={250 + i * 42} y={91} width="30" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
            ))}
            {/* Hero copy */}
            <text x={60} y={130} fontSize="8.5" fontWeight="600" fill={hue} letterSpacing="1.2">
              BIRKHADEM, ALGER
            </text>
            <text x={60} y={170} fontSize="34" fontWeight="700" fill={INK} style={{ fontFamily: COND }}>
              PLUS FORT,
            </text>
            <text x={60} y={208} fontSize="34" fontWeight="700" fill={hue} style={{ fontFamily: COND }}>
              CHAQUE SEMAINE.
            </text>
            <rect x={60} y={222} width={240} height="6" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x={60} y={235} width={190} height="6" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x={60} y={254} width={140} height={28} rx="6" fill={hue} />
            <text x={130} y={272} textAnchor="middle" fontSize="9" fontWeight="700" fill="#111" letterSpacing="0.4">
              SÉANCE D&apos;ESSAI
            </text>
            <rect x={208} y={254} width={96} height={28} rx="6" fill="none" stroke="rgba(255,255,255,0.25)" />
            <text x={256} y={272} textAnchor="middle" fontSize="9" fontWeight="600" fill={INK} letterSpacing="0.4">
              TARIFS
            </text>
            {/* Stats row */}
            {[
              { v: "27", l: "Activités" },
              { v: "3 000 DA", l: "Dès / mois" },
              { v: "31K", l: "Instagram" },
            ].map((k, i) => (
              <g key={k.l}>
                <rect x={60 + i * 128} y={300} width={116} height={60} rx="10" fill={CARD} stroke={STROKE} />
                <text x={74 + i * 128} y={330} fontSize="17" fontWeight="700" fill={INK} style={{ fontFamily: COND }}>
                  {k.v}
                </text>
                <text x={74 + i * 128} y={347} fontSize="8.5" fill={MUTED}>
                  {k.l}
                </text>
              </g>
            ))}
          </Browser>
          {/* Floating planning card */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={416} y={88} width={196} height={246} rx="16" fill="#1d1d20" stroke="rgba(255,255,255,0.12)" />
            <text x={432} y={116} fontSize="12" fontWeight="700" fill={INK} letterSpacing="0.6" style={{ fontFamily: COND }}>
              PLANNING 2026-27
            </text>
            <Pill x={432} y={126} w={56} text="Femmes" color={hue} />
            <rect x={494} y={126} width={56} height="18" rx="9" fill="rgba(255,255,255,0.06)" />
            <text x={522} y={138.5} textAnchor="middle" fontSize="9" fill={MUTED}>
              Hommes
            </text>
            {days.map((d, i) => (
              <text key={d} x={446 + i * 34} y={168} textAnchor="middle" fontSize="8" fontWeight="600" fill={MUTED}>
                {d}
              </text>
            ))}
            {slots.map((row, r) =>
              row.map((on, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={432 + c * 34}
                  y={178 + r * 34}
                  width="28"
                  height="26"
                  rx="6"
                  fill={on ? hue : "rgba(255,255,255,0.05)"}
                  fillOpacity={on ? (r === 1 && c === 2 ? 1 : 0.28) : 1}
                />
              )),
            )}
            {/* Booking via WhatsApp */}
            <rect x={432} y={290} width={164} height={28} rx="14" fill="#25d366" fillOpacity="0.16" />
            <circle cx={450} cy={304} r="6" fill="none" stroke="#25d366" strokeWidth="1.6" />
            <text x={464} y={307.5} fontSize="9" fontWeight="600" fill="#25d366">
              Réserver sur WhatsApp
            </text>
          </g>
          {/* InBody badge */}
          <g filter={`url(#${ids.shadow})`}>
            <rect x={300} y={18} width={150} height={48} rx="14" fill="#1d1d20" stroke="rgba(255,255,255,0.12)" />
            <circle cx={324} cy={42} r="11" fill={hue} fillOpacity="0.18" />
            <path d="M317 42 h3 l2.5 -5 l3.5 10 l2.5 -5 h3" fill="none" stroke={hue} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x={342} y={39} fontSize="10" fontWeight="600" fill={INK}>
              Bilan InBody
            </text>
            <text x={342} y={53} fontSize="8.5" fill={MUTED}>
              Résultat en 15 s
            </text>
          </g>
        </>
      )}
    </Canvas>
  );
}

const ART: Record<ArtKey, () => React.JSX.Element> = {
  sonatrach: SonatrachArt,
  casnos: CasnosArt,
  retain: RetainArt,
  loshmedia: LoshMediaArt,
  evolveflows: EvolveFlowsArt,
  douzepile: DouzePileArt,
  haddar: HaddarArt,
  gigafitness: GigaFitnessArt,
};

export function ProjectArt({ art }: { art: ArtKey }) {
  const Comp = ART[art];
  return <Comp />;
}
