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
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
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
              className="inline-flex h-9 items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full max-w-3xl space-y-10">
          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              Build habits. Earn progress. Stay motivated.
            </span>
            <h1 className="mx-auto max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
              Make every goal feel achievable
            </h1>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Gamify turns your daily routines into a clear journey of points,
              streaks, and milestones so you can see progress and keep moving.
            </p>

            <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-zinc-200 rounded-2xl border border-zinc-200 bg-white py-4 shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="px-3">
                <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  500+
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Tasks completed
                </p>
              </div>
              <div className="px-3">
                <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  7 days
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Avg. streak
                </p>
              </div>
              <div className="px-3">
                <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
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
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
              >
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-zinc-900 px-8 text-sm font-medium text-white transition-colors hover:bg-zinc-700 sm:w-auto dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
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
