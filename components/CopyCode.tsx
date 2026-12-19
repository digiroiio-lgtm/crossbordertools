"use client";
import { useState } from "react";

/** A read-only code box with a copy button. */
export function CopyCode({ code, label = "Copy code" }: { code: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="mt-3">
      <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-slate-50 p-3 text-xs text-slate-700">{code}</pre>
      <button type="button" className="mt-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
        onClick={() => navigator.clipboard.writeText(code).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}>
        {done ? "Copied" : label}
      </button>
    </div>
  );
}
