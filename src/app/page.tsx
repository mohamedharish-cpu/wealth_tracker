"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */
type Txn = {
  id: number;
  name: string;
  subtitle: string;
  icon: string;
  amount: number;
  category: string;
};

type NavKey =
  | "dashboard"
  | "analytics"
  | "charts"
  | "wallet"
  | "targets"
  | "settings";

/* ------------------------------------------------------------------ */
/* Icons (inline SVG, outline style)                                  */
/* ------------------------------------------------------------------ */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Icon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const c = { className, viewBox: "0 0 24 24", ...stroke };
  switch (name) {
    case "menu":
      return (
        <svg {...c}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
    case "dashboard":
      return (
        <svg {...c}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...c}>
          <path d="M4 20V10M9 20V4M14 20v-7M19 20V8" />
        </svg>
      );
    case "charts":
      return (
        <svg {...c}>
          <path d="M12 3v9l7 3" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...c}>
          <rect x="3" y="6" width="18" height="13" rx="2.5" />
          <path d="M3 10h18" />
          <circle cx="16.5" cy="14.5" r="1" />
        </svg>
      );
    case "targets":
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.4" />
        </svg>
      );
    case "settings":
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 12.6a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9 3.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.4H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z" />
        </svg>
      );
    case "user":
      return (
        <svg {...c}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...c}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 9h18M8 3v4M16 3v4" />
        </svg>
      );
    case "bell":
      return (
        <svg {...c}>
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
      );
    case "bolt":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
        </svg>
      );
    case "close":
      return (
        <svg {...c}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    /* transaction icons */
    case "bag":
      return (
        <svg {...c}>
          <path d="M6 8h12l-1 12H7z" />
          <path d="M9 8a3 3 0 0 1 6 0" />
        </svg>
      );
    case "coin":
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v10M9.5 9.5a2.5 2 0 0 1 5 0c0 1.4-1.1 1.6-2.5 2s-2.5.6-2.5 2a2.5 2 0 0 0 5 0" />
        </svg>
      );
    case "rupee":
      return (
        <svg {...c}>
          <path d="M7 5h10M7 9h10M15 5c0 4-3 5-6 5l6 6" />
        </svg>
      );
    case "card":
      return (
        <svg {...c}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18M6 15h4" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...c}>
          <path d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6 1.3A3.5 3.5 0 0 1 17 18z" />
        </svg>
      );
    case "search":
      return (
        <svg {...c}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    default:
      return <svg {...c} />;
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.abs(n));

function amountLabel(n: number) {
  return `${n < 0 ? "-" : "+"}₹${inr(n)}`;
}

/* ------------------------------------------------------------------ */
/* Spending chart datasets                                            */
/* ------------------------------------------------------------------ */
const CHART_DATA: Record<
  string,
  { labels: string[]; points: number[]; total: number; peakIndex: number }
> = {
  Weekly: {
    labels: ["Sun 8", "Mon 5", "Tue 15", "Wed 20", "Thu 25", "Fri 30"],
    points: [120000, 175000, 260000, 210000, 370000, 300000, 375000],
    total: 11366,
    peakIndex: 4,
  },
  Month: {
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"],
    points: [90000, 140000, 120000, 250000, 190000, 320000, 280000],
    total: 48210,
    peakIndex: 5,
  },
  "2d": {
    labels: ["6a", "12p", "6p", "12a", "6a", "12p"],
    points: [40000, 90000, 60000, 150000, 110000, 80000, 130000],
    total: 3985,
    peakIndex: 3,
  },
};

/* ------------------------------------------------------------------ */
/* Area chart component                                               */
/* ------------------------------------------------------------------ */
function SpendingChart({ activeKey }: { activeKey: string }) {
  const data = CHART_DATA[activeKey];
  const W = 640;
  const H = 380;
  const padL = 62;
  const padR = 20;
  const padT = 20;
  const padB = 46;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  const maxY = 400000;
  const yTicks = [0, 50000, 100000, 155000, 200000, 255000, 300000, 350000, 400000];

  const pts = data.points;
  const stepX = chartW / (pts.length - 1);

  const coords = pts.map((v, i) => {
    const x = padL + i * stepX;
    const y = padT + chartH - (v / maxY) * chartH;
    return { x, y };
  });

  // Smooth path using Catmull-Rom -> Bezier
  function smoothPath(c: { x: number; y: number }[]) {
    if (c.length < 2) return "";
    let d = `M ${c[0].x} ${c[0].y}`;
    for (let i = 0; i < c.length - 1; i++) {
      const p0 = c[i - 1] || c[i];
      const p1 = c[i];
      const p2 = c[i + 1];
      const p3 = c[i + 2] || p2;
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  }

  const linePath = smoothPath(coords);
  const areaPath =
    linePath +
    ` L ${coords[coords.length - 1].x} ${padT + chartH}` +
    ` L ${coords[0].x} ${padT + chartH} Z`;

  const peak = coords[Math.min(data.peakIndex, coords.length - 1)];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
          <stop offset="55%" stopColor="#d97706" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#080706" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Y grid + labels */}
      {yTicks.map((t) => {
        const y = padT + chartH - (t / maxY) * chartH;
        return (
          <g key={t}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke="#a78bfa"
              strokeOpacity="0.06"
            />
            <text
              x={padL - 10}
              y={y + 4}
              textAnchor="end"
              className="fill-stone-400"
              fontSize="12"
            >
              {inr(t)}
            </text>
          </g>
        );
      })}

      {/* X labels */}
      {data.labels.map((lb, i) => {
        const x = padL + (chartW / (data.labels.length - 1)) * i;
        return (
          <text
            key={`${lb}-${i}`}
            x={x}
            y={H - 20}
            textAnchor="middle"
            className="fill-stone-400"
            fontSize="12"
          >
            {lb}
          </text>
        );
      })}
      <text
        x={padL + chartW / 2}
        y={H - 2}
        textAnchor="middle"
        className="fill-stone-500"
        fontSize="12"
      >
        Timeframe
      </text>

      {/* Area */}
      <path key={`a-${activeKey}`} d={areaPath} fill="url(#areaFill)" />

      {/* Line */}
      <path
        key={`l-${activeKey}`}
        d={linePath}
        fill="none"
        stroke="url(#lineGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#glow)"
        className="animate-draw"
      />

      {/* Peak node */}
      <g className="animate-node-glow">
        <circle cx={peak.x} cy={peak.y} r="9" fill="#fbbf24" fillOpacity="0.25" />
        <circle cx={peak.x} cy={peak.y} r="5.5" fill="#fbbf24" />
        <circle cx={peak.x} cy={peak.y} r="2.5" fill="#fff7ed" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Card shell                                                         */
/* ------------------------------------------------------------------ */
function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl bg-stone-900/40 border border-amber-500/15 backdrop-blur-xl shadow-[0_0_40px_-15px_rgba(217,119,6,0.4)] ${className}`}
    >
      {/* top light streak */}
      <div className="pointer-events-none absolute -top-px left-1/2 -translate-x-1/2 h-[2px] w-2/3 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent blur-[1px]" />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Transaction row                                                    */
/* ------------------------------------------------------------------ */
function TxnRow({ t }: { t: Txn }) {
  const positive = t.amount >= 0;
  return (
    <div className="flex items-center gap-3 py-2.5 group">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-700/10 border border-amber-500/20 text-amber-300">
        <Icon name={t.icon} className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-stone-100">{t.name}</p>
        <p className="truncate text-xs text-stone-400">{t.subtitle}</p>
      </div>
      <span
        className={`shrink-0 font-semibold tabular-nums ${
          positive ? "text-emerald-400" : "text-rose-400"
        }`}
      >
        {amountLabel(t.amount)}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Placeholder view                                                   */
/* ------------------------------------------------------------------ */
function PlaceholderView({ title, icon }: { title: string; icon: string }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-4 p-16 text-center min-h-[60vh]">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-700/10 border border-amber-500/25 text-amber-300">
        <Icon name={icon} className="w-9 h-9" />
      </div>
      <h2 className="text-2xl font-bold gold-text">{title}</h2>
      <p className="max-w-md text-stone-400">
        The {title} module is part of the Centurion suite. Your dashboard is fully
        interactive — switch back anytime.
      </p>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                     */
/* ------------------------------------------------------------------ */
export default function Page() {
  const [nav, setNav] = useState<NavKey>("dashboard");
  const [chartKey, setChartKey] = useState<keyof typeof CHART_DATA>("Weekly");
  const [showModal, setShowModal] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [txns, setTxns] = useState<Txn[]>([]);
  const [loading, setLoading] = useState(true);
  const bellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/transactions")
      .then((r) => r.json())
      .then((d) => setTxns(d.transactions ?? []))
      .catch(() => setTxns([]))
      .finally(() => setLoading(false));
  }, []);

  // close popovers on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
        setShowCalendar(false);
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const chart = CHART_DATA[chartKey];

  // top-6 for the dashboard list
  const shortList = useMemo(() => {
    const order = ["Bating", "Fwtanoot", "Transaction", "Comimd", "Azure", "Net Worth"];
    const byName = new Map(txns.map((t) => [t.name, t]));
    const picked = order.map((n) => byName.get(n)).filter(Boolean) as Txn[];
    return picked.length ? picked : txns.slice(0, 6);
  }, [txns]);

  const notifications = [
    { t: "Large expense detected", d: "Halcyon −₹21,990 · just now", icon: "bag" },
    { t: "Salary credited", d: "Aurelia +₹42,500 · 2h ago", icon: "rupee" },
    { t: "Bill due soon", d: "Meridian renewal in 3 days", icon: "card" },
    { t: "Net worth up 4.2%", d: "This week vs last week", icon: "analytics" },
  ];

  const navItems: { key: NavKey; icon: string }[] = [
    { key: "dashboard", icon: "dashboard" },
    { key: "analytics", icon: "analytics" },
    { key: "charts", icon: "charts" },
    { key: "wallet", icon: "wallet" },
    { key: "targets", icon: "targets" },
    { key: "settings", icon: "settings" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080706] text-stone-100">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-purple-700/25 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-violet-800/20 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-fuchsia-900/20 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-amber-700/10 blur-[120px]" />
      </div>

      <div className="relative z-10 flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 z-30 flex h-screen w-16 md:w-20 flex-col items-center border-r border-amber-500/10 bg-black/40 backdrop-blur-xl py-6">
          <button
            onClick={() => setNav("dashboard")}
            className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl text-stone-300 hover:text-amber-300 hover:bg-amber-500/10 transition"
            aria-label="Menu"
          >
            <Icon name="menu" className="w-6 h-6" />
          </button>

          <nav className="flex flex-1 flex-col items-center gap-2">
            {navItems.map((item) => {
              const active = nav === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setNav(item.key)}
                  aria-label={item.key}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition ${
                    active
                      ? "bg-gradient-to-br from-purple-600/40 to-violet-700/30 text-amber-300 border border-amber-400/30 shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)]"
                      : "text-stone-400 hover:text-amber-300 hover:bg-white/5"
                  }`}
                >
                  {active && (
                    <span className="absolute -left-[13px] md:-left-[17px] h-6 w-1 rounded-r bg-gradient-to-b from-amber-300 to-amber-600" />
                  )}
                  <Icon name={item.icon} className="w-5 h-5" />
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setNav("settings")}
            aria-label="Profile"
            className="mt-4 flex h-11 w-11 items-center justify-center rounded-full border border-amber-500/20 text-stone-300 hover:text-amber-300 hover:bg-amber-500/10 transition"
          >
            <Icon name="user" className="w-5 h-5" />
          </button>
        </aside>

        {/* Main area */}
        <div className="ml-16 md:ml-20 flex-1">
          <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8 py-6">
            {/* Header */}
            <header className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 via-violet-600 to-amber-500 blur-[6px] opacity-70" />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-violet-700 to-amber-600 text-white font-black text-lg">
                    C
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight gold-text">
                  Centurion
                </h1>
              </div>

              <div ref={bellRef} className="flex items-center gap-2 md:gap-3">
                {/* Calendar */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowCalendar((v) => !v);
                      setShowNotifs(false);
                      setShowProfile(false);
                    }}
                    aria-label="Calendar"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-stone-900/50 text-stone-300 hover:text-amber-300 hover:border-amber-400/40 transition"
                  >
                    <Icon name="calendar" className="w-5 h-5" />
                  </button>
                  {showCalendar && <CalendarPopover />}
                </div>

                {/* Bell */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowNotifs((v) => !v);
                      setShowCalendar(false);
                      setShowProfile(false);
                    }}
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-stone-900/50 text-stone-300 hover:text-amber-300 hover:border-amber-400/40 transition"
                  >
                    <Icon name="bell" className="w-5 h-5" />
                    <span className="absolute right-2 top-2 flex h-2.5 w-2.5">
                      <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-rose-500" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
                    </span>
                  </button>
                  {showNotifs && (
                    <div className="absolute right-0 top-12 z-40 w-80 origin-top-right animate-scale-in rounded-2xl border border-amber-500/20 bg-stone-950/95 backdrop-blur-xl p-2 shadow-2xl">
                      <div className="flex items-center justify-between px-3 py-2">
                        <p className="font-semibold text-stone-100">Notifications</p>
                        <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300">
                          {notifications.length} new
                        </span>
                      </div>
                      <div className="max-h-72 space-y-1 overflow-y-auto custom-scroll">
                        {notifications.map((n, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-white/5 transition"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300">
                              <Icon name={n.icon} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-stone-100">
                                {n.t}
                              </p>
                              <p className="text-xs text-stone-400">{n.d}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Avatar */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowProfile((v) => !v);
                      setShowNotifs(false);
                      setShowCalendar(false);
                    }}
                    aria-label="Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-stone-500 to-stone-700 text-stone-100 ring-2 ring-amber-500/20 hover:ring-amber-400/50 transition"
                  >
                    <Icon name="user" className="w-5 h-5" />
                  </button>
                  {showProfile && (
                    <div className="absolute right-0 top-12 z-40 w-56 origin-top-right animate-scale-in rounded-2xl border border-amber-500/20 bg-stone-950/95 backdrop-blur-xl p-2 shadow-2xl">
                      <div className="px-3 py-2">
                        <p className="font-semibold text-stone-100">Marcus Aurelius</p>
                        <p className="text-xs text-stone-400">Centurion Elite</p>
                      </div>
                      <div className="my-1 h-px bg-white/10" />
                      {["My Profile", "Preferences", "Billing", "Sign out"].map((o) => (
                        <button
                          key={o}
                          onClick={() => setShowProfile(false)}
                          className="w-full rounded-lg px-3 py-2 text-left text-sm text-stone-300 hover:bg-white/5 hover:text-amber-300 transition"
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* Views */}
            {nav === "dashboard" ? (
              <DashboardGrid
                chart={chart}
                chartKey={chartKey}
                setChartKey={setChartKey}
                shortList={shortList}
                loading={loading}
                onViewAll={() => setShowModal(true)}
              />
            ) : nav === "analytics" ? (
              <PlaceholderView title="Analytics" icon="analytics" />
            ) : nav === "charts" ? (
              <PlaceholderView title="Charts" icon="charts" />
            ) : nav === "wallet" ? (
              <PlaceholderView title="Wallet" icon="wallet" />
            ) : nav === "targets" ? (
              <PlaceholderView title="Targets" icon="targets" />
            ) : (
              <PlaceholderView title="Settings" icon="settings" />
            )}
          </div>
        </div>
      </div>

      {/* Made in Bolt badge */}
      <div className="fixed bottom-4 right-4 z-20 flex items-center gap-2 rounded-xl border border-amber-500/20 bg-stone-900/70 backdrop-blur px-3 py-2 text-sm text-stone-200">
        <Icon name="bolt" className="w-4 h-4 text-amber-400" />
        <span className="font-medium">Made in Bolt</span>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-2xl animate-scale-in">
            <Card className="flex max-h-[85vh] flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-amber-500/15 p-5">
                <div>
                  <h3 className="text-xl font-bold gold-text">All Transactions</h3>
                  <p className="text-sm text-stone-400">
                    {txns.length} records in your archive
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/20 text-stone-300 hover:text-amber-300 hover:bg-amber-500/10 transition"
                >
                  <Icon name="close" className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scroll p-5 pt-2 divide-y divide-white/5">
                {txns.map((t) => (
                  <TxnRow key={t.id} t={t} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Calendar popover                                                   */
/* ------------------------------------------------------------------ */
function CalendarPopover() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const monthName = now.toLocaleString("en-US", { month: "long" });
  const cells: (number | null)[] = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  return (
    <div className="absolute right-0 top-12 z-40 w-72 origin-top-right animate-scale-in rounded-2xl border border-amber-500/20 bg-stone-950/95 backdrop-blur-xl p-4 shadow-2xl">
      <p className="mb-3 text-center font-semibold text-amber-300">
        {monthName} {year}
      </p>
      <div className="mb-1 grid grid-cols-7 text-center text-[11px] text-stone-500">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {cells.map((c, i) => (
          <div
            key={i}
            className={`flex h-8 items-center justify-center rounded-lg ${
              c === now.getDate()
                ? "bg-gradient-to-br from-amber-400 to-amber-600 font-bold text-black"
                : c
                ? "text-stone-300 hover:bg-white/5 cursor-pointer"
                : ""
            }`}
          >
            {c ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard grid                                                     */
/* ------------------------------------------------------------------ */
function DashboardGrid({
  chart,
  chartKey,
  setChartKey,
  shortList,
  loading,
  onViewAll,
}: {
  chart: (typeof CHART_DATA)[string];
  chartKey: keyof typeof CHART_DATA;
  setChartKey: (k: keyof typeof CHART_DATA) => void;
  shortList: Txn[];
  loading: boolean;
  onViewAll: () => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Total Monthly Spend */}
      <Card className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-stone-300">Total Monthly Spend</p>
            <p className="mt-2 text-4xl md:text-5xl font-bold gold-text">
              ₹{inr(chart.total)}
            </p>
          </div>
          <span className="rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_20px_-4px_rgba(245,158,11,0.7)]">
            Net Worth
          </span>
        </div>
      </Card>

      {/* Net Worth */}
      <Card className="p-6">
        <p className="text-stone-300">Net Worth</p>
        <p className="mt-2 text-4xl md:text-5xl font-bold gold-text drop-shadow-[0_0_25px_rgba(245,158,11,0.35)]">
          ₹9,13,634
        </p>
      </Card>

      {/* Spending Analytics */}
      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-stone-100">Spending Analytics</h2>
          <div className="flex items-center gap-1 rounded-xl border border-amber-500/15 bg-black/30 p-1">
            {(Object.keys(CHART_DATA) as (keyof typeof CHART_DATA)[]).map((k) => (
              <button
                key={k}
                onClick={() => setChartKey(k)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  chartKey === k
                    ? "bg-gradient-to-br from-amber-400/90 to-amber-600/90 text-black"
                    : "text-stone-400 hover:text-amber-300"
                }`}
              >
                {k === "Weekly" ? "Weekly" : k === "Month" ? "Month" : "2d"}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[360px] w-full">
          <SpendingChart activeKey={chartKey} />
        </div>
      </Card>

      {/* Transaction History */}
      <Card className="flex flex-col p-6">
        <h2 className="mb-2 text-xl font-bold text-stone-100">Transaction History</h2>
        <div className="flex-1 -mx-1 max-h-[360px] overflow-y-auto custom-scroll px-1 divide-y divide-white/5">
          {loading ? (
            <div className="space-y-3 py-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-11 w-11 animate-pulse rounded-xl bg-white/5" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-white/5" />
                    <div className="h-2.5 w-1/4 animate-pulse rounded bg-white/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            shortList.map((t) => <TxnRow key={t.id} t={t} />)
          )}
        </div>
        <button
          onClick={onViewAll}
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 py-3 font-bold text-black shadow-[0_8px_30px_-8px_rgba(245,158,11,0.6)] transition hover:brightness-110 active:scale-[0.99]"
        >
          View All Transactions
        </button>
      </Card>
    </div>
  );
}
