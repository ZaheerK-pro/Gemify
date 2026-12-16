import Link from "next/link";
import { ThemeToggle } from "../components/theme-toggle";

const weeklyProgress = [
  { day: "M", completed: true },
  { day: "T", completed: true },
  { day: "W", completed: true },
  { day: "T", completed: true },
  { day: "F", completed: false },
  { day: "S", completed: false },
  { day: "S", completed: false },
];

const tasks = [
  { title: "Morning workout", detail: "Move your body for 20 minutes", points: "+20", done: true },
  { title: "Read a few pages", detail: "Make time for a little learning", points: "+15", done: false },
  { title: "Plan tomorrow", detail: "Set yourself up for a great day", points: "+10", done: false },
];

const projects = [
  {
    title: "30-day wellness reset",
    category: "Health",
    detail: "Build a routine that makes you feel your best.",
    progress: 68,
    milestones: "4 of 6 milestones",
    color: "violet",
  },
  {
    title: "Design foundations",
    category: "Learning",
    detail: "Grow your skills one lesson at a time.",
    progress: 42,
    milestones: "5 of 12 lessons",
    color: "orange",
  },
  {
    title: "A year of reading",
    category: "Personal",
    detail: "Make a little room for a good book each day.",
    progress: 75,
    milestones: "9 of 12 books",
    color: "emerald",
  },
];

const navigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Goals", href: "/dashboard/goals" },
  { label: "Progress", href: "/dashboard/progress" },
  { label: "Rewards", href: "/dashboard/rewards" },
  { label: "Features", href: "/dashboard/features" },
  { label: "About", href: "/dashboard/about" },
  { label: "Contact", href: "/dashboard/contact" },
  { label: "Careers", href: "/dashboard/careers" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3 lg:flex-nowrap">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
              G
            </span>
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Gamify
            </span>
          </Link>
          <nav aria-label="Main navigation" className="order-3 flex w-full min-w-0 gap-5 overflow-x-auto pb-1 lg:order-0 lg:w-auto lg:flex-1 lg:justify-center">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="shrink-0 text-sm font-medium text-zinc-600 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Log out
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <section id="overview" className="flex scroll-mt-24 flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-violet-600 dark:text-violet-400">Your dashboard</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              You&apos;re doing great, keep it up.
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              A little progress each day adds up. Here&apos;s your journey so far.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-violet-600 px-5 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 transition-colors hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400"
          >
            Explore features
          </Link>
        </section>

        <section id="progress" aria-label="Your progress" className="mt-8 scroll-mt-24 grid gap-4 sm:grid-cols-3">
          <article className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm dark:border-violet-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total points</p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">1,240</p>
            <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">+45 points today</p>
          </article>
          <article className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Current streak</p>
            <p className="mt-3 flex items-baseline gap-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
              4 <span className="text-base font-semibold text-orange-500">days</span>
            </p>
            <div className="mt-4 flex gap-2" aria-label="Four day streak">
              {weeklyProgress.map((day, index) => (
                <div key={`${day.day}-${index}`} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${day.completed ? "bg-orange-500" : "border border-zinc-300 dark:border-zinc-700"}`} />
                  <span className="text-[10px] font-medium text-zinc-400">{day.day}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm dark:border-emerald-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Your level</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">12</p>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                72% complete
              </span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className="h-full w-[72%] rounded-full bg-emerald-500" />
            </div>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">280 XP to level 13</p>
          </article>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div id="goals" className="scroll-mt-24 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Today</p>
                <h2 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white">Your daily goals</h2>
              </div>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">1 of 3 complete</span>
            </div>
            <div className="mt-5 space-y-3">
              {tasks.map((task) => (
                <article key={task.title} className="flex items-center gap-4 rounded-2xl border border-zinc-100 p-4 dark:border-zinc-800">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${task.done ? "border-violet-600 bg-violet-600 text-white dark:border-violet-500 dark:bg-violet-500" : "border-zinc-300 dark:border-zinc-700"}`}>
                    {task.done && (
                      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                        <path d="m3.5 8 3 3 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className={`text-sm font-semibold ${task.done ? "text-zinc-500 line-through dark:text-zinc-500" : "text-zinc-900 dark:text-zinc-100"}`}>
                      {task.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{task.detail}</p>
                  </div>
                  <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">{task.points}</span>
                </article>
              ))}
            </div>
          </div>

          <aside id="rewards" className="scroll-mt-24 rounded-3xl bg-zinc-900 p-6 text-white shadow-sm dark:bg-zinc-900 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Keep your momentum</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">You&apos;re building something good.</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Every goal you finish is another vote for the person you want to become. Keep showing up.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-medium text-zinc-400">This week</p>
              <p className="mt-1 text-lg font-bold">4 days in a row</p>
              <p className="mt-1 text-xs text-zinc-400">One more day to beat your best streak</p>
            </div>
          </aside>
        </section>

        <section id="projects" className="mt-10 scroll-mt-24">
          <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end dark:border-zinc-800">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
                Bigger picture
              </p>
              <h2 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white">
                Your projects
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Bring your goals together and keep moving toward what matters.
              </p>
            </div>
            <Link
              href="/dashboard/goals"
              className="text-sm font-semibold text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
            >
              Explore your goals <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      project.color === "violet"
                        ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                        : project.color === "orange"
                          ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    }`}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                      <rect x="4" y="4" width="16" height="16" rx="3" />
                      <path d="M8 9h8M8 13h5M8 17h3" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 min-h-10 text-sm leading-5 text-zinc-500 dark:text-zinc-400">
                  {project.detail}
                </p>
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-500 dark:text-zinc-400">
                      {project.milestones}
                    </span>
                    <span className="font-bold text-zinc-700 dark:text-zinc-200">
                      {project.progress}%
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
                    role="progressbar"
                    aria-label={`${project.title} progress`}
                    aria-valuenow={project.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`h-full rounded-full ${
                        project.color === "violet"
                          ? "bg-violet-600 dark:bg-violet-500"
                          : project.color === "orange"
                            ? "bg-orange-500"
                            : "bg-emerald-500"
                      }`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
                <Link
                  href="/dashboard/goals"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  View project <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
