import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 text-center font-sans dark:bg-black">
      <div className="max-w-md space-y-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome to Gamify
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Something new is on the way.
          </p>
        </div>
        <div>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
