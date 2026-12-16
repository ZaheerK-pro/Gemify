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

const rewards = [
  { id: 1, title: "Movie night", detail: "Enjoy a guilt-free evening", cost: 300, color: "violet", icon: "film" },
  { id: 2, title: "Coffee break", detail: "A favorite drink on you", cost: 180, color: "orange", icon: "coffee" },
  { id: 3, title: "New book", detail: "Add something inspiring", cost: 450, color: "emerald", icon: "book" },
  { id: 4, title: "Lazy morning", detail: "Sleep in with no alarms", cost: 250, color: "violet", icon: "moon" },
];

const achievements = [
  { title: "On a roll", detail: "Maintain a 7-day streak", icon: "flame", unlocked: true },
  { title: "Goal getter", detail: "Complete 10 goals", icon: "target", unlocked: true },
  { title: "Early bird", detail: "Finish 5 goals before noon", icon: "sun", unlocked: false },
];

export default function RewardsPage() {
  const [points, setPoints] = useState(1240);
  const [redeemed, setRedeemed] = useState<number[]>([]);

  function redeem(rewardId: number, cost: number) {
    if (points < cost || redeemed.includes(rewardId)) return;
    setPoints((current) => current - cost);
    setRedeemed((current) => [...current, rewardId]);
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
                  item.label === "Rewards"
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">Rewards</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Celebrate your hard work.</h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Use the XP you've earned on things that make you feel good.</p>
          </div>
          <div className="flex h-12 items-center gap-3 rounded-full border border-violet-200 bg-white px-4 shadow-sm dark:border-violet-950 dark:bg-zinc-950">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                <path d="m10 2 2.2 5.8L18 10l-5.8 2.2L10 18l-2.2-5.8L2 10l5.8-2.2L10 2Z" />
              </svg>
            </span>
            <span className="text-sm font-bold">{points.toLocaleString()} XP</span>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="relative min-h-56 overflow-hidden rounded-[28px] bg-zinc-900 p-7 text-white shadow-sm sm:p-8 dark:bg-violet-950">
            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[32px] border-white/5" />
            <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-violet-500/20 blur-2xl" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">This month</p>
                <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight sm:text-3xl">You're just 260 XP away from your next reward.</h2>
              </div>
              <div className="mt-8">
                <div className="mb-2 flex justify-between text-xs font-medium text-zinc-300">
                  <span>Level 12</span>
                  <span>1,500 XP</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[72%] rounded-full bg-violet-400" />
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">This week</p>
            <h2 className="mt-1 text-xl font-bold">Your progress</h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-orange-50 p-4 dark:bg-orange-950/40">
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-300">7</p>
                <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">day streak</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-300">420</p>
                <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">XP earned</p>
              </div>
            </div>
          </article>
        </section>

        <section className="mt-8">
          <div className="flex items-end justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">Treat yourself</p>
              <h2 className="mt-1 text-xl font-bold">Available rewards</h2>
            </div>
            <span className="text-xs font-medium text-zinc-400">{rewards.length} available</span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rewards.map((reward) => {
              const isRedeemed = redeemed.includes(reward.id);
              const canAfford = points >= reward.cost;
              return (
                <article key={reward.id} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    reward.color === "violet"
                      ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                      : reward.color === "orange"
                        ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                        : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  }`}>
                    {reward.icon === "film" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4" />
                      </svg>
                    )}
                    {reward.icon === "coffee" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <path d="M5 8h12v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" /><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 21h10M8 3v2M12 3v2M16 3v2" />
                      </svg>
                    )}
                    {reward.icon === "book" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
                      </svg>
                    )}
                    {reward.icon === "moon" && (
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                        <path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z" />
                      </svg>
                    )}
                  </span>
                  <h3 className="mt-5 text-base font-bold">{reward.title}</h3>
                  <p className="mt-1 min-h-10 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{reward.detail}</p>
                  <button
                    type="button"
                    disabled={isRedeemed || !canAfford}
                    onClick={() => redeem(reward.id, reward.cost)}
                    className={`mt-5 flex h-10 w-full items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      isRedeemed
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : canAfford
                          ? "bg-zinc-900 text-white hover:bg-violet-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-violet-400"
                          : "cursor-not-allowed bg-zinc-100 text-zinc-400 dark:bg-zinc-900"
                    }`}
                  >
                    {isRedeemed ? "Redeemed" : `${reward.cost} XP`}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">Milestones</p>
              <h2 className="mt-1 text-xl font-bold">Achievements</h2>
            </div>
            <span className="text-xs font-medium text-zinc-400">2 of 3 unlocked</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {achievements.map((achievement) => (
              <div key={achievement.title} className={`flex items-center gap-3 rounded-2xl border p-4 ${
                achievement.unlocked
                  ? "border-violet-100 bg-violet-50/60 dark:border-violet-950 dark:bg-violet-950/30"
                  : "border-zinc-100 bg-zinc-50 opacity-60 dark:border-zinc-800 dark:bg-zinc-900/50"
              }`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  achievement.unlocked
                    ? "bg-violet-600 text-white dark:bg-violet-500"
                    : "border border-zinc-300 text-zinc-400 dark:border-zinc-700"
                }`}>
                  {achievement.unlocked ? (
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
                      <rect x="5" y="8" width="10" height="8" rx="2" /><path d="M7.5 8V6a2.5 2.5 0 0 1 5 0v2" />
                    </svg>
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold">{achievement.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{achievement.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
