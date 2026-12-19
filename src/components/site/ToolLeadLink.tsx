"use client";

import Link from "next/link";

export const TOOL_CONTEXT_KEY = "mp-tool-audit-context";

export default function ToolLeadLink({ summary, href = "/get-started/request-an-audit/", className, children }: {
  summary: string;
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return <Link href={href} className={className} data-tool-handoff onClick={() => {
    try {
      sessionStorage.setItem(TOOL_CONTEXT_KEY, JSON.stringify({
        tool: window.location.pathname,
        summary: summary.slice(0, 1500),
      }));
    } catch { /* The destination form still works if storage is unavailable. */ }
  }}>{children}</Link>;
}
