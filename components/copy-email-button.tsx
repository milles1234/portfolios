"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex h-11 items-center rounded-lg bg-ink px-5 text-sm font-medium text-surface transition-[background-color,transform] duration-150 hover:bg-ink/88 active:scale-[0.98]"
    >
      {copied ? "Email copied" : `Copy ${email}`}
    </button>
  );
}
