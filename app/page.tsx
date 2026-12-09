export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 text-center font-sans dark:bg-black">
      <div className="max-w-md space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Welcome to Gamify
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Something new is on the way.
        </p>
      </div>
    </main>
  );
}
