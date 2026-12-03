"use client";

import { ErrorState } from "@/components/States";

export default function GlobalError({ reset }) {
  return (
    <div className="page">
      <ErrorState onRetry={reset} />
    </div>
  );
}
