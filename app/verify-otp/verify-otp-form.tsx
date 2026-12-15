"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ClipboardEvent, FormEvent, KeyboardEvent, useRef, useState } from "react";

const OTP_LENGTH = 6;

export function VerifyOtpForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const phone = searchParams.get("phone");
  const verificationTarget = phone
    ? { type: "phone", value: phone }
    : { type: "email", value: email };
  const backHref = phone ? "/signup" : "/forgot-password";
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  function updateDigit(index: number, rawValue: string) {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      setVerified(false);
      setError("");
      return;
    }

    const next = [...digits];
    const chars = cleaned.slice(0, OTP_LENGTH - index).split("");
    chars.forEach((char, offset) => {
      next[index + offset] = char;
    });
    setDigits(next);
    setVerified(false);
    setError("");

    const nextFocusIndex = Math.min(index + chars.length, OTP_LENGTH - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = "";
      setDigits(next);
      setVerified(false);
      setError("");
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    setVerified(false);
    setError("");

    const focusIndex = Math.min(pasted.length, OTP_LENGTH) - 1;
    inputRefs.current[focusIndex]?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = digits.join("");
    if (code.length !== OTP_LENGTH) {
      setError(`Please enter the ${OTP_LENGTH}-digit verification code.`);
      return;
    }
    setError("");
    setVerified(true);
  }

  return (
    <div className="w-full max-w-sm rounded-2xl border border-violet-100 bg-white p-8 shadow-[0_16px_50px_rgba(124,58,237,0.10)] dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {verificationTarget.type === "phone"
            ? "Verify phone number"
            : "Verify OTP"}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {verificationTarget.value ? (
            <>
              Enter the {OTP_LENGTH}-digit code sent to{" "}
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {verificationTarget.value}
              </span>
              .
            </>
          ) : (
            `Enter the ${OTP_LENGTH}-digit verification code.`
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <span className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
            Verification code
          </span>
          <div className="grid grid-cols-6 gap-2">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
                maxLength={1}
                required
                value={digit}
                onChange={(e) => updateDigit(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-12 w-full rounded-lg border border-violet-200 bg-white text-center font-mono text-lg font-semibold text-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-100 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300 dark:focus:ring-0"
              />
            ))}
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}

        {verified && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            OTP verified (demo — no backend connected yet).
          </p>
        )}

        <div className="space-y-2.5">
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-violet-600 px-5 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 transition-colors hover:bg-violet-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Verify
          </button>
          <Link
            href={backHref}
            className="inline-flex h-10 w-full items-center justify-center rounded-full border border-zinc-300 px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Back
          </Link>
        </div>
      </form>
    </div>
  );
}
