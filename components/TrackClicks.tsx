"use client";
import { useEffect } from "react";
import { pageType, pushEvent } from "@/lib/datalayer";

/** Sends `affiliate_click` for every click on an outbound partner link (/go/[slug]), wherever it sits. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="/go/"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.origin);
      pushEvent("affiliate_click", {
        tool: url.pathname.split("/")[2],
        placement: (url.searchParams.get("src") ?? "").slice(0, 60),
        page_type: pageType(location.pathname),
        page_path: location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
