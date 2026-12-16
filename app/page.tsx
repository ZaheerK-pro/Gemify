import Link from "next/link";
import { ThemeToggle } from "./components/theme-toggle";

const highlights = [
  {
    title: "Track Goals",
    description: "Organize daily tasks and milestones in one simple place.",
    label: "01",
    icon: "target",
  },
  {
    title: "Build Streaks",
    description: "Stay consistent and earn points as you complete activities.",
    label: "02",
    icon: "flame",
  },
  {
    title: "Level Up",
    description: "Watch your progress grow with clear, motivating feedback.",
    label: "03",
    icon: "spark",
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

          <section
            id="features"
            className="rounded-[28px] border border-violet-100 bg-white/70 p-4 text-left shadow-[0_20px_60px_rgba(124,58,237,0.08)] backdrop-blur-sm sm:p-5 dark:border-violet-950/70 dark:bg-zinc-950/70 dark:shadow-none"
          >
            <div className="mb-4 flex items-end justify-between px-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
                  Features
                </p>
                <h2 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">
                  Your progress, made visible
                </h2>
              </div>
              <span className="hidden text-xs font-medium text-zinc-400 sm:block">
                Built for better habits
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-900"
                >
                  <span className="absolute right-4 top-3 text-4xl font-black tracking-tight text-zinc-100 dark:text-zinc-900">
                    {item.label}
                  </span>
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition-colors group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-950/70 dark:text-violet-300 dark:group-hover:bg-violet-500">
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
                  <h3 className="mt-4 text-sm font-bold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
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
