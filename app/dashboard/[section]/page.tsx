import Link from "next/link";
import { notFound } from "next/navigation";

const sections: Record<string, string> = {
  about: "About",
  careers: "Careers",
  contact: "Contact",
  features: "Features",
  goals: "Goals",
  progress: "Progress",
  rewards: "Rewards",
};

export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = sections[section];

  if (!title) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center font-sans dark:bg-black">
      <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">
        {title}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
        This page is ready for its own design.
      </h1>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Back to dashboard
      </Link>
    </main>
  );
}
