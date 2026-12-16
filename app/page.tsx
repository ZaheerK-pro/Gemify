import Link from "next/link";
import { ThemeToggle } from "./components/theme-toggle";

const highlights = [
  {
    title: "Track Goals",
    description: "Turn big goals into clear daily actions and keep every milestone in sight.",
    eyebrow: "Daily planning",
    icon: "target",
    accent: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  },
  {
    title: "Build Streaks",
    description: "Stay consistent with gentle momentum, rewards, and a streak worth protecting.",
    eyebrow: "Stay consistent",
    icon: "flame",
    accent: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  },
  {
    title: "Level Up",
    description: "Earn points, unlock milestones, and watch your effort become visible progress.",
    eyebrow: "Visible progress",
    icon: "spark",
    accent: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#f7f8fc] font-sans dark:bg-[#09090b]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/25 blur-3xl dark:bg-violet-500/10" />
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
              G
            </span>
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Gamify
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-9 items-center justify-center rounded-full bg-violet-600 px-4 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 transition-colors hover:bg-violet-700 dark:bg-violet-500 dark:text-white dark:hover:bg-violet-400"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full max-w-3xl space-y-10">
          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 shadow-sm dark:border-violet-900/70 dark:bg-violet-950/50 dark:text-violet-300">
              Build habits. Earn progress. Stay motivated.
            </span>
            <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-zinc-950 sm:text-6xl dark:text-white">
              Make every goal feel achievable
            </h1>
            <p className="mx-auto max-w-xl text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
              Gamify turns your daily routines into a clear journey of points,
              streaks, and milestones so you can see progress and keep moving.
            </p>

            <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-violet-100 rounded-2xl border border-violet-100 bg-white/90 py-4 shadow-[0_12px_40px_rgba(124,58,237,0.08)] backdrop-blur-sm dark:divide-violet-950 dark:border-violet-900/60 dark:bg-zinc-950/90 dark:shadow-none">
              <div className="px-3">
                <p className="text-xl font-bold text-violet-700 dark:text-violet-300">
                  500+
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Tasks completed
                </p>
              </div>
              <div className="px-3">
                <p className="text-xl font-bold text-violet-700 dark:text-violet-300">
                  7 days
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Avg. streak
                </p>
              </div>
              <div className="px-3">
                <p className="text-xl font-bold text-violet-700 dark:text-violet-300">
                  12 levels
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  To master
                </p>
              </div>
            </div>
          </div>

          <section id="features" className="text-left">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-400">
                  Everything in one place
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                  A simple system for real progress
                </h2>
              </div>
              <span className="hidden text-sm text-zinc-500 sm:block dark:text-zinc-400">
                Designed to keep you moving
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_16px_50px_rgba(24,24,27,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_20px_55px_rgba(124,58,237,0.12)] dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none dark:hover:border-violet-900"
                >
                  <div className="border-b border-zinc-100 p-5 pb-4 dark:border-zinc-800">
                    <div className="flex items-center justify-between">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.accent}`}>
                        {item.icon === "target" && (
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                            <circle cx="12" cy="12" r="8" />
                            <circle cx="12" cy="12" r="3" />
                            <path d="M15 9l4-4" />
                          </svg>
                        )}
                        {item.icon === "flame" && (
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                            <path d="M13.5 3.5c.5 4-2.5 5-2.5 8 0 1.5 1 2.5 2 3.5 1.5-1 2-2.5 1.5-4.5 3 2 4 4.5 3 7a7 7 0 0 1-13-1.5c0-4 3-6.5 5-9.5" />
                          </svg>
                        )}
                        {item.icon === "spark" && (
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                            <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
                            <path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
                          </svg>
                        )}
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-300 dark:text-zinc-700">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>

                    {item.icon === "target" && (
                      <div className="mt-5 space-y-2 rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900">
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                          </span>
                          Morning workout
                          <span className="ml-auto text-violet-600 dark:text-violet-400">+20</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                          <div className="h-full w-3/4 rounded-full bg-violet-500" />
                        </div>
                      </div>
                    )}

                    {item.icon === "flame" && (
                      <div className="mt-5 flex items-end justify-between rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900">
                        {[0, 1, 2, 3, 4, 5, 6].map((day) => (
                          <div key={day} className="flex flex-col items-center gap-1.5">
                            <span className={`h-2.5 w-2.5 rounded-full ${day < 5 ? "bg-orange-500" : "border border-zinc-300 dark:border-zinc-700"}`} />
                            <span className="text-[9px] font-medium text-zinc-400">{["M", "T", "W", "T", "F", "S", "S"][day]}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.icon === "spark" && (
                      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-4 border-emerald-100 border-r-emerald-500 text-xs font-bold text-emerald-700 dark:border-emerald-950 dark:border-r-emerald-500 dark:text-emerald-300">
                          72
                        </div>
                        <div>
                          <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Level 12</p>
                          <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">280 XP to next</p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-violet-600 px-8 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-colors hover:bg-violet-700 sm:w-auto dark:bg-violet-500 dark:text-white dark:hover:bg-violet-400"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="inline-flex h-11 w-full items-center justify-center rounded-full border border-zinc-300 px-8 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 sm:w-auto dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
