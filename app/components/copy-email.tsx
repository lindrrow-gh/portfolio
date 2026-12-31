"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

const labels: Record<State, string> = {
  idle: "Copy email",
  copied: "Email copied",
  failed: "Select the address to copy it",
};

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button className="button button-quiet" onClick={copy} type="button">
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
