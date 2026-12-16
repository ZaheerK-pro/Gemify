"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "../../components/theme-toggle";

const navigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Goals", href: "/dashboard/goals" },
  { label: "Progress", href: "/dashboard/progress" },
  { label: "Rewards", href: "/dashboard/rewards" },
];

const activity = {
  Week: [62, 78, 55, 88, 72, 92, 68],
  Month: [45, 68, 58, 76, 82, 74, 91, 86, 66, 94, 88, 72],
};

const categories = [
  { name: "Health", value: 72, points: "480 XP", color: "bg-violet-500" },
  { name: "Learning", value: 58, points: "360 XP", color: "bg-orange-500" },
  { name: "Personal", value: 84, points: "400 XP", color: "bg-emerald-500" },
];

const recentActivity = [
  { title: "Morning workout", detail: "Health goal", points: "+40 XP", time: "Today, 8:30 AM", color: "violet" },
  { title: "Finished a chapter", detail: "Learning goal", points: "+25 XP", time: "Yesterday", color: "orange" },
  { title: "Daily reflection", detail: "Personal goal", points: "+15 XP", time: "Yesterday", color: "emerald" },
];

export default function ProgressPage() {
  const [range, setRange] = useState<"Week" | "Month">("Week");
  const bars = activity[range];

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
                  item.label === "Progress"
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">Progress</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Look how far you've come.</h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Your consistency is adding up. Keep the momentum moving.</p>
          </div>
          <div className="flex w-fit rounded-full border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {(["Week", "Month"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${range === item ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm dark:border-violet-950/70 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total XP</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                  <path d="m10 2 2.2 5.8L18 10l-5.8 2.2L10 18l-2.2-5.8L2 10l5.8-2.2L10 2Z" />
                </svg>
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">1,240</p>
            <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">+18% this month</p>
          </article>

          <article className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-950/70 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Current streak</p>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-300">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                  <path d="M11 2c.4 3.2-2 4-2 6.5 0 1.2.8 2.2 1.7 3 1.2-.8 1.7-2.1 1.3-3.7 2.5 1.6 3.3 3.8 2.5 6A6 6 0 0 1 5 12.5C5 9.2 7.5 7 9.2 4.5c.4 1.7 1.2 2.5 2.4 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">7 <span className="text-base text-zinc-400">days</span></p>
            <p className="mt-2 text-xs font-semibold text-orange-500">Best streak: 12 days</p>
          </article>

          <article className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm dark:border-emerald-950/70 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Goals completed</p>
            <p className="mt-3 text-3xl font-bold tracking-tight">18</p>
            <p className="mt-2 text-xs font-medium text-zinc-400">5 more than last month</p>
          </article>

          <article className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Current level</p>
            <div className="mt-3 flex items-end justify-between">
              <p className="text-3xl font-bold tracking-tight">12</p>
              <p className="pb-1 text-xs font-semibold text-violet-600 dark:text-violet-400">72%</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div className="h-full w-[72%] rounded-full bg-violet-600 dark:bg-violet-500" />
            </div>
          </article>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">Activity</p>
                <h2 className="mt-1 text-xl font-bold">XP earned</h2>
              </div>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                {range === "Week" ? "420 XP" : "1,240 XP"}
              </span>
            </div>
            <div className="mt-8 flex h-52 items-end gap-2 sm:gap-3" aria-label={`${range} XP chart`}>
              {bars.map((height, index) => (
                <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2">
                  <div
                    className={`mx-auto w-full max-w-10 rounded-t-lg transition-all ${index === bars.length - 1 ? "bg-violet-600 dark:bg-violet-500" : "bg-violet-100 dark:bg-violet-950"}`}
                    style={{ height: `${height}%` }}
                    title={`${height * 4} XP`}
                  />
                  <span className="text-center text-[10px] font-medium text-zinc-400">
                    {range === "Week" ? ["M", "T", "W", "T", "F", "S", "S"][index] : `${index + 1}`}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">By category</p>
            <h2 className="mt-1 text-xl font-bold">Goal balance</h2>
            <div className="mt-6 space-y-5">
              {categories.map((category) => (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold">{category.name}</span>
                    <span className="text-xs font-medium text-zinc-400">{category.points}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div className={`h-full rounded-full ${category.color}`} style={{ width: `${category.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-6 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">Recent</p>
              <h2 className="mt-1 text-xl font-bold">Latest activity</h2>
            </div>
            <Link href="/dashboard/goals" className="text-xs font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400">View goals →</Link>
          </div>
          <div className="mt-5 divide-y divide-zinc-100 dark:divide-zinc-800">
            {recentActivity.map((item) => (
              <div key={item.title} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                  item.color === "violet"
                    ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                    : item.color === "orange"
                      ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                }`}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                    <path d="M10 2.5 12 7l4.5 2-4.5 2L10 15.5 8 11l-4.5-2L8 7l2-4.5Z" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.detail} · {item.time}</p>
                </div>
                <span className="text-sm font-bold text-violet-600 dark:text-violet-400">{item.points}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
