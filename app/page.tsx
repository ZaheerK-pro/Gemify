import Link from "next/link";
import { ThemeToggle } from "./components/theme-toggle";

const highlights = [
  {
    title: "Track Goals",
    description: "Organize daily tasks and milestones in one simple place.",
  },
  {
    title: "Build Streaks",
    description: "Stay consistent and earn points as you complete activities.",
  },
  {
    title: "Level Up",
    description: "Watch your progress grow with clear, motivating feedback.",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#f7f8fc] font-sans dark:bg-[#09090b]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/25 blur-3xl dark:bg-violet-500/10" />
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 dark:bg-violet-500">
              G
            </span>
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Gamify
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="#about"
              className="hidden text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 sm:inline dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              About
            </Link>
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

          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-sm shadow-violet-950/5 dark:border-violet-900/50 dark:bg-zinc-950"
              >
                <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <section
            id="about"
            className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white/90 px-6 py-12 text-center shadow-[0_16px_50px_rgba(124,58,237,0.08)] sm:px-10 dark:border-violet-900/50 dark:bg-zinc-950"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-500/10" />
            <div className="relative space-y-5">
              <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 dark:border-violet-900/70 dark:bg-violet-950/50 dark:text-violet-300">
                About Gamify
              </span>
              <h2 className="mx-auto max-w-xl text-3xl font-bold leading-tight tracking-[-0.03em] text-zinc-950 sm:text-4xl dark:text-white">
                Progress you can see and feel
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-7 text-zinc-600 sm:text-base dark:text-zinc-400">
                Gamify turns small, repeatable actions into meaningful progress
                with a simple experience that keeps your goals within reach.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 text-left sm:grid-cols-3">
                <div className="rounded-2xl border border-violet-100 bg-[#f8f7ff] p-4 dark:border-violet-900/50 dark:bg-zinc-900">
                  <p className="text-lg font-bold text-violet-700 dark:text-violet-300">01</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Set your goals</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">Choose what matters and break it into tasks.</p>
                </div>
                <div className="rounded-2xl border border-violet-100 bg-[#f8f7ff] p-4 dark:border-violet-900/50 dark:bg-zinc-900">
                  <p className="text-lg font-bold text-violet-700 dark:text-violet-300">02</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Stay consistent</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">Build streaks with clear daily momentum.</p>
                </div>
                <div className="rounded-2xl border border-violet-100 bg-[#f8f7ff] p-4 dark:border-violet-900/50 dark:bg-zinc-900">
                  <p className="text-lg font-bold text-violet-700 dark:text-violet-300">03</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Celebrate progress</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">Earn points and unlock new levels.</p>
                </div>
              </div>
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
