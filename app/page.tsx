import Link from "next/link";
import { ThemeToggle } from "./components/theme-toggle";

const highlights = [
  {
    title: "Track Goals",
    description: "Organize daily tasks and milestones in one simple place.",
    icon: "target",
  },
  {
    title: "Build Streaks",
    description: "Stay consistent and earn points as you complete activities.",
    icon: "flame",
  },
  {
    title: "Level Up",
    description: "Watch your progress grow with clear, motivating feedback.",
    icon: "spark",
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-[#f7f8fc] font-sans dark:bg-[#09090b]">
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-fuchsia-200/20 blur-3xl dark:bg-fuchsia-500/10" />
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
              G
            </span>
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Gamify
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              href="#about"
              className="hidden text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 sm:block dark:text-zinc-400 dark:hover:text-white"
            >
              About
            </Link>
            <Link
              href="#features"
              className="hidden text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 sm:block dark:text-zinc-400 dark:hover:text-white"
            >
              Features
            </Link>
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

      <main
        id="about"
        className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6 py-12 lg:py-16"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <section className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-500" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-violet-700 dark:text-violet-300">
                About Gamify
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[0.96] tracking-[-0.055em] text-zinc-950 sm:text-6xl dark:text-white">
              Turn effort into{" "}
              <span className="text-violet-600 dark:text-violet-400">momentum.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
              A refreshingly simple way to set goals, build routines, and see
              every small win become part of your bigger story.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="inline-flex h-11 items-center justify-center rounded-full bg-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all hover:-translate-y-0.5 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400"
              >
                Start your journey
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-zinc-300 px-6 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                I already have an account
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 border-y border-zinc-200 py-5 dark:border-zinc-800">
              <div>
                <p className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">500+</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">tasks completed</p>
              </div>
              <div className="border-l border-zinc-200 pl-5 dark:border-zinc-800">
                <p className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">7 days</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">average streak</p>
              </div>
              <div className="border-l border-zinc-200 pl-5 dark:border-zinc-800">
                <p className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">12</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">levels to master</p>
              </div>
            </div>
          </section>

          <section aria-label="Gamify progress preview" className="relative">
            <div className="absolute inset-x-12 bottom-[-18px] h-16 rounded-full bg-violet-500/20 blur-2xl dark:bg-violet-500/10" />
            <div className="relative rounded-[28px] border border-zinc-200 bg-white p-4 shadow-[0_24px_70px_rgba(24,24,27,0.12)] sm:p-5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <div className="mb-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Monday, 16 December</p>
                  <h2 className="mt-1 text-lg font-bold text-zinc-950 dark:text-white">Good morning, Alex</h2>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  A
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_190px]">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">Today&apos;s goals</p>
                    <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">3 / 5</span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {[
                      ["Morning workout", "25 min", true],
                      ["Read a chapter", "20 min", true],
                      ["Plan tomorrow", "10 min", false],
                    ].map(([title, time, complete]) => (
                      <div
                        key={String(title)}
                        className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
                      >
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${complete ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-300 dark:border-zinc-700"}`}>
                          {complete ? "✓" : ""}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className={`truncate text-xs font-semibold ${complete ? "text-zinc-400 line-through" : "text-zinc-800 dark:text-zinc-200"}`}>{String(title)}</p>
                          <p className="mt-0.5 text-[10px] text-zinc-400">{String(time)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                  <div className="flex min-h-32 flex-col justify-between rounded-2xl bg-violet-600 p-4 text-white">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-violet-100">Weekly XP</p>
                      <span className="text-lg">✦</span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold tracking-tight">1,240</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-violet-400/50">
                        <div className="h-full w-[72%] rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                  <div className="flex min-h-32 flex-col justify-between rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
                    <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Current streak</p>
                    <div>
                      <p className="text-3xl font-bold text-zinc-950 dark:text-white">7 <span className="text-sm font-medium text-zinc-400">days</span></p>
                      <p className="mt-2 text-[10px] font-semibold text-orange-500">Keep it going! 🔥</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white/95 p-4 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                    {item.icon === "target" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                        <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                    {item.icon === "flame" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                        <path d="M13.5 3.5c.5 4-2.5 5-2.5 8 0 1.5 1 2.5 2 3.5 1.5-1 2-2.5 1.5-4.5 3 2 4 4.5 3 7a7 7 0 0 1-13-1.5c0-4 3-6.5 5-9.5.5 2 1.5 3 3 3.5" />
                      </svg>
                    )}
                    {item.icon === "spark" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section id="features" className="mt-24 w-full scroll-mt-20 border-t border-zinc-200 pt-16 dark:border-zinc-800">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-700 dark:text-violet-300">
                Built for progress
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-4xl dark:text-white">
                Everything you need to keep moving forward.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              Simple systems, clear feedback, and rewarding milestones—all in one focused workspace.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="group rounded-[24px] border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(124,58,237,0.10)] dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-900">
              <div className="flex h-36 items-center justify-center rounded-2xl bg-violet-50 dark:bg-violet-950/30">
                <div className="w-[78%] space-y-2 rounded-xl border border-violet-100 bg-white p-3 shadow-sm dark:border-violet-900/60 dark:bg-zinc-950">
                  <div className="flex items-center justify-between">
                    <span className="h-2 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                    <span className="h-5 w-5 rounded-full bg-violet-600" />
                  </div>
                  <div className="h-2 w-full rounded-full bg-violet-100 dark:bg-violet-950" />
                  <div className="h-2 w-2/3 rounded-full bg-zinc-100 dark:bg-zinc-900" />
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">01</p>
                  <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">Plan with purpose</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    Turn big goals into clear daily actions that are easy to start and satisfying to finish.
                  </p>
                </div>
              </div>
            </article>

            <article className="group rounded-[24px] border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(124,58,237,0.10)] dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-900">
              <div className="flex h-36 items-center justify-center gap-3 rounded-2xl bg-orange-50/70 dark:bg-orange-950/20">
                {[3, 5, 7].map((day, index) => (
                  <div
                    key={day}
                    className={`flex h-20 w-12 flex-col items-center justify-end rounded-full border pb-2 ${
                      index === 2
                        ? "border-orange-300 bg-orange-500 text-white"
                        : "border-orange-100 bg-white text-orange-500 dark:border-orange-950 dark:bg-zinc-950"
                    }`}
                  >
                    <span className="mb-2 text-lg">{index === 2 ? "🔥" : "✓"}</span>
                    <span className="text-[10px] font-bold">{day}d</span>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">02</p>
                <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">Protect your streak</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  See your consistency grow and get a timely nudge before your momentum slips.
                </p>
              </div>
            </article>

            <article className="group rounded-[24px] border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(124,58,237,0.10)] dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-violet-900">
              <div className="flex h-36 items-center justify-center rounded-2xl bg-zinc-950 dark:bg-zinc-900">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-violet-500/20 border-t-violet-400 border-r-violet-400">
                  <div className="text-center text-white">
                    <p className="text-xl font-bold">Lv. 12</p>
                    <p className="text-[9px] text-zinc-400">Master</p>
                  </div>
                  <span className="absolute -right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-violet-500 text-xs">✦</span>
                </div>
              </div>
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">03</p>
                <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">Celebrate every level</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  Earn XP, unlock milestones, and watch your everyday effort become visible progress.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
