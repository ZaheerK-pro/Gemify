"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "../../components/theme-toggle";

type Goal = {
  id: number;
  title: string;
  category: "Health" | "Learning" | "Personal";
  detail: string;
  progress: number;
  target: number;
  points: number;
  due: string;
  color: "violet" | "orange" | "emerald";
};

const initialGoals: Goal[] = [
  {
    id: 1,
    title: "Build a consistent workout routine",
    category: "Health",
    detail: "Complete 12 workouts this month",
    progress: 8,
    target: 12,
    points: 240,
    due: "12 days left",
    color: "violet",
  },
  {
    id: 2,
    title: "Finish the design foundations course",
    category: "Learning",
    detail: "Watch 20 lessons and finish 5 exercises",
    progress: 14,
    target: 20,
    points: 180,
    due: "Due Jan 4",
    color: "orange",
  },
  {
    id: 3,
    title: "Read 12 books this year",
    category: "Personal",
    detail: "11 chapters left across 3 books",
    progress: 9,
    target: 12,
    points: 320,
    due: "18 days left",
    color: "emerald",
  },
];

const navigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Goals", href: "/dashboard/goals" },
  { label: "Progress", href: "/dashboard/progress" },
  { label: "Rewards", href: "/dashboard/rewards" },
];

const colorStyles = {
  violet: {
    icon: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
    bar: "bg-violet-600 dark:bg-violet-500",
  },
  orange: {
    icon: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    bar: "bg-orange-500",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    bar: "bg-emerald-500",
  },
};

function TargetIcon({ color }: { color: Goal["color"] }) {
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${colorStyles[color].icon}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m14.5 9.5 5-5M16.5 4.5h3v3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function GoalsPage() {
  const [goals, setGoals] = useState(initialGoals);
  const [filter, setFilter] = useState<"All" | "In progress" | "Completed">("All");
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const visibleGoals =
    filter === "All"
      ? goals
      : filter === "Completed"
        ? goals.filter((goal) => goal.progress >= goal.target)
        : goals.filter((goal) => goal.progress < goal.target);

  function addGoal() {
    const title = newTitle.trim();
    if (!title) return;
    setGoals((current) => [
      ...current,
      {
        id: Date.now(),
        title,
        category: "Personal",
        detail: "A new goal is ready to get started",
        progress: 0,
        target: 10,
        points: 100,
        due: "No due date",
        color: "violet",
      },
    ]);
    setNewTitle("");
    setShowForm(false);
  }

  function advanceGoal(id: number) {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === id && goal.progress < goal.target
          ? { ...goal, progress: goal.progress + 1 }
          : goal,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] font-sans text-zinc-950 dark:bg-[#09090b] dark:text-white">
      <header className="border-b border-zinc-200 bg-white/85 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">G</span>
            <span className="text-base font-semibold tracking-tight">Gamify</span>
          </Link>
          <nav aria-label="Main navigation" className="order-3 flex w-full gap-5 overflow-x-auto pb-1 sm:order-none sm:w-auto">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`shrink-0 text-sm font-medium transition-colors ${
                  item.label === "Goals"
                    ? "text-violet-600 dark:text-violet-400"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300" aria-label="Open profile">
              A
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">Goals</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Make progress that matters.</h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Turn your intentions into small, achievable wins.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all hover:-translate-y-0.5 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
            </svg>
            Create goal
          </button>
        </section>

        {showForm && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              addGoal();
            }}
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-violet-200 bg-white p-4 shadow-sm sm:flex-row dark:border-violet-950 dark:bg-zinc-950"
          >
            <label htmlFor="new-goal" className="sr-only">Goal title</label>
            <input
              id="new-goal"
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              autoFocus
              placeholder="What do you want to achieve?"
              className="h-11 min-w-0 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none ring-violet-500 placeholder:text-zinc-400 focus:border-violet-400 focus:ring-2 dark:border-zinc-800 dark:bg-zinc-900"
            />
            <div className="flex gap-2">
              <button type="submit" className="h-11 flex-1 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-700 sm:flex-none">Add goal</button>
              <button type="button" onClick={() => setShowForm(false)} className="h-11 flex-1 rounded-xl border border-zinc-200 px-4 text-sm font-semibold text-zinc-600 hover:bg-zinc-50 sm:flex-none dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900">Cancel</button>
            </div>
          </form>
        )}

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Active goals</p>
            <p className="mt-3 text-3xl font-bold tracking-tight">{goals.filter((goal) => goal.progress < goal.target).length}</p>
          </article>
          <article className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm dark:border-violet-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Overall progress</p>
            <p className="mt-3 text-3xl font-bold tracking-tight">68%</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className="h-full w-[68%] rounded-full bg-violet-600 dark:bg-violet-500" />
            </div>
          </article>
          <article className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm dark:border-emerald-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Points earned</p>
            <p className="mt-3 text-3xl font-bold tracking-tight">740</p>
            <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">+120 this month</p>
          </article>
        </section>

        <section className="mt-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center dark:border-zinc-800">
            <h2 className="text-xl font-bold">Your goals</h2>
            <div className="flex w-fit rounded-full border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950">
              {(["All", "In progress", "Completed"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${filter === item ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {visibleGoals.map((goal) => {
              const percentage = Math.min(100, Math.round((goal.progress / goal.target) * 100));
              const complete = goal.progress >= goal.target;
              return (
                <article key={goal.id} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-start gap-4">
                    <TargetIcon color={goal.color} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400">{goal.category}</span>
                          <h3 className="mt-1 text-base font-bold leading-snug">{goal.title}</h3>
                        </div>
                        <button type="button" aria-label={`More options for ${goal.title}`} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200">
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                            <circle cx="4" cy="10" r="1.25" /><circle cx="10" cy="10" r="1.25" /><circle cx="16" cy="10" r="1.25" />
                          </svg>
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{goal.detail}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">{goal.progress} / {goal.target}</span>
                      <span className="font-bold text-violet-600 dark:text-violet-400">{percentage}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div className={`h-full rounded-full transition-all ${colorStyles[goal.color].bar}`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5">
                          <circle cx="10" cy="10" r="7" /><path d="M10 6v4l2.5 1.5" strokeLinecap="round" />
                        </svg>
                        {goal.due}
                      </span>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">+{goal.points} XP</span>
                    </div>
                    <button
                      type="button"
                      disabled={complete}
                      onClick={() => advanceGoal(goal.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                        complete
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          : "border border-zinc-200 text-zinc-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-violet-800 dark:hover:bg-violet-950 dark:hover:text-violet-300"
                      }`}
                    >
                      {complete ? "Completed" : "Log progress"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
