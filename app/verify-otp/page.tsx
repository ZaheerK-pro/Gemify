import { Suspense } from "react";
import { ThemeToggle } from "../components/theme-toggle";
import { VerifyOtpForm } from "./verify-otp-form";

export default function VerifyOtpPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <Suspense fallback={null}>
        <VerifyOtpForm />
      </Suspense>
    </main>
  );
}
