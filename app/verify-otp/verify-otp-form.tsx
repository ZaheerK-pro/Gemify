"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

export function VerifyOtpForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setVerified(true);
  }

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Verify OTP
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {email ? (
            <>
              Enter the OTP sent to{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{email}</span>.
            </>
          ) : (
            "Enter the OTP sent to your email."
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="otp"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            OTP
          </label>
          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              if (verified) setVerified(false);
            }}
            placeholder="Enter OTP"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
          />
        </div>

        {verified && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            OTP verified (demo — no backend connected yet).
          </p>
        )}

        <div className="space-y-2.5">
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Verify
          </button>
          <Link
            href="/forgot-password"
            className="inline-flex h-10 w-full items-center justify-center rounded-full border border-zinc-300 px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Back
          </Link>
        </div>
      </form>
    </div>
  );
}
