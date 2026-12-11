import { Suspense } from "react";
import { VerifyOtpForm } from "./verify-otp-form";

export default function VerifyOtpPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <Suspense fallback={null}>
        <VerifyOtpForm />
      </Suspense>
    </main>
  );
}
