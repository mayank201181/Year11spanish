"use client";
// Top header + persistent bottom navigation dock across ALL screen sizes (mobile, iPad & desktop).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { ChangeNameLink, VisitorGreeting, useVisitorName } from "./NameGate";
import { rankFor } from "@/lib/learning";
import { addDaysISO, todayISO } from "@/lib/dates";

const NAV = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/topics", label: "Topics", icon: "📚" },
  { href: "/vocab", label: "Vocab", icon: "🗣️" },
  { href: "/watch", label: "Watch", icon: "🎬" },
  { href: "/episodes", label: "Sitcom", icon: "📺" },
  { href: "/daily", label: "Daily 5", icon: "🎯" },
  { href: "/review", label: "Review", icon: "🔁" },
  { href: "/progress", label: "Progress", icon: "📈" },
];

const DESKTOP_NAV = [
  { href: "/topics", label: "Topics" },
  { href: "/vocab", label: "🗣️ Vocab" },
  { href: "/verbs", label: "🔤 Verbs" },
  { href: "/formulas", label: "📋 Grammar" },
  { href: "/cram", label: "🚨 Cram" },
  { href: "/watch", label: "🎬 Watch" },
  { href: "/episodes", label: "📺 Sitcom" },
  { href: "/exam", label: "📝 Exams" },
];

function active(path: string, href: string) {
  return href === "/" ? path === "/" : path.startsWith(href);
}

export function SiteHeader() {
  const { data, activeProfile, mode, account, accountsAvailable, switchProfile, logout, leaveGuest } = useStore();
  const path = usePathname() ?? "/";
  const visitorName = useVisitorName();
  const shownName = activeProfile?.name ?? visitorName ?? "Learner";
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const menuRef = useRef<HTMLDivElement>(null);
  const { rank } = rankFor(data.stars);
  const streak = data.streak;
  const streakLive = streak.count > 1 && (streak.last === todayISO() || streak.last === addDaysISO(-1));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenAt(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-6 max-w-5xl items-end gap-2 px-4 sm:hidden">
        <VisitorGreeting name={activeProfile?.name} changeable={mode === "guest"} className="text-xs text-ink-2" />
        {mode === "guest" ? <ChangeNameLink /> : null}
      </div>
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2.5 px-4">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="flex h-8 min-w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 px-1.5 text-sm text-white" aria-hidden>
            4SP1
          </span>
          <span className="hidden sm:inline">IGCSE Spanish</span>
        </Link>
        <VisitorGreeting name={activeProfile?.name} changeable={mode === "guest"} className="hidden text-sm text-ink-2 sm:inline-block sm:max-w-[9rem] lg:max-w-[7rem]" />

        <nav className="ml-1 hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {DESKTOP_NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-bold xl:px-2.5 xl:text-sm ${active(path, n.href) ? "bg-brand-soft text-brand" : "text-ink-2 hover:bg-surface-2"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link href="/episodes" className="chip border-brand/30 bg-brand-soft text-brand text-xs sm:text-sm lg:hidden" title="All 7 ¡Rumbo al Nueve! Sitcom Episodes">
            📺 <span className="hidden sm:inline">Sitcom</span>
          </Link>
          <Link href="/watch" className="chip border-brand/30 bg-brand-soft text-brand text-xs sm:text-sm lg:hidden" title="Watch by topic">
            🎬 <span className="hidden sm:inline">Watch</span>
          </Link>
          <Link href="/cram" className="chip border-bad/30 bg-bad-soft text-bad text-xs sm:text-sm lg:hidden" title="Edexcel 4SP1 Exam Marks-Savers">
            🚨 <span className="hidden sm:inline">Marks-Savers</span>
          </Link>

          <Link href="/progress" className="chip text-sm" title={`${rank.name} · ${data.stars} stars`}>
            ⭐ {data.stars}
          </Link>

          {streakLive ? (
            <span className="chip hidden text-sm sm:inline-flex" title="Days in a row">
              🔥 {streak.count}
            </span>
          ) : null}

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpenAt(open ? null : path)}
              aria-expanded={open}
              aria-haspopup="menu"
              aria-label={`${shownName} menu`}
              className="flex h-10 items-center gap-1 rounded-xl px-2 hover:bg-surface-2"
            >
              <span className="text-2xl" aria-hidden>
                {activeProfile?.avatar ?? "🇪🇸"}
              </span>
            </button>

            {open ? (
              <div role="menu" className="card absolute right-0 top-12 z-40 w-64 p-2 text-sm">
                <div className="px-3 py-2 text-xs text-ink-2">
                  {mode === "guest" ? `${shownName} — saved automatically on this device` : `${account?.name ?? ""} family`}
                </div>
                <Link role="menuitem" href="/cram" className="block rounded-lg px-3 py-2 font-bold text-bad hover:bg-surface-2">
                  🚨 4SP1 Exam Cram &amp; Marks-Savers
                </Link>
                <Link role="menuitem" href="/vocab" className="block rounded-lg px-3 py-2 font-bold text-brand hover:bg-surface-2">
                  🗣️ 850+ IGCSE Vocab Bank
                </Link>
                <Link role="menuitem" href="/verbs" className="block rounded-lg px-3 py-2 font-bold text-brand hover:bg-surface-2">
                  🔤 8-Tense Verb Conjugator
                </Link>
                <Link role="menuitem" href="/formulas" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  📋 Grade-9 Grammar Vault
                </Link>
                <Link role="menuitem" href="/episodes" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  📺 ¡Rumbo al Nueve! Sitcom
                </Link>
                <Link role="menuitem" href="/watch" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  🎬 Watch Hub
                </Link>
                <Link role="menuitem" href="/sprint" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  ⚡ 60s Fluency Sprint
                </Link>
                <Link role="menuitem" href="/skills" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  🧩 Skills &amp; Mastery
                </Link>
                <Link role="menuitem" href="/exam" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                  📝 Edexcel 4SP1 Mock Papers
                </Link>
                {mode === "cloud" ? (
                  <>
                    <hr className="my-1 border-line" />
                    <Link role="menuitem" href="/parent" className="block rounded-lg px-3 py-2 hover:bg-surface-2">
                      👨‍👩‍👧 Parent dashboard
                    </Link>
                    {account && account.profiles.length > 1 ? (
                      <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={switchProfile}>
                        🔄 Switch learner
                      </button>
                    ) : null}
                    <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={() => void logout()}>
                      🚪 Sign out
                    </button>
                  </>
                ) : null}
                {mode === "guest" ? (
                  <>
                    <hr className="my-1 border-line" />
                    <div onClick={() => setOpenAt(null)}>
                      <ChangeNameLink className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2">✏️ Change name ({shownName})</ChangeNameLink>
                    </div>
                  </>
                ) : null}
                {mode !== "cloud" && accountsAvailable ? (
                  <>
                    <button role="menuitem" type="button" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-surface-2" onClick={leaveGuest}>
                      ☁️ Sign in / create account
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  const path = usePathname() ?? "/";

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur" aria-label="Bottom navigation">
      <div className="mx-auto grid max-w-4xl grid-cols-8 px-1">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`flex flex-col items-center gap-0.5 whitespace-nowrap px-0.5 py-2 text-[0.58rem] font-bold transition-colors sm:text-xs ${
              active(path, n.href) ? "text-brand" : "text-ink-2 hover:text-ink"
            }`}
            aria-current={active(path, n.href) ? "page" : undefined}
          >
            <span className="text-lg sm:text-xl" aria-hidden>
              {n.icon}
            </span>
            {n.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
