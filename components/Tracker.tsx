"use client";

import { useEffect, useRef } from "react";

export function Tracker({ landingPageId }: { landingPageId: string }) {
  const fired = useRef<Set<string>>(new Set());

  useEffect(() => {
    function send(type: string) {
      if (fired.current.has(type)) return;
      fired.current.add(type);
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ landingPageId, type })
      }).catch(() => {});
    }

    send("view");

    function onScroll() {
      const scrollPercent =
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (scrollPercent > 0.5) send("scroll_50");
      if (scrollPercent > 0.9) send("scroll_90");
    }

    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest("[data-cta]");
      if (target) {
        fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ landingPageId, type: "cta_click", meta: { cta: target.getAttribute("data-cta") || "" } })
        }).catch(() => {});
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, [landingPageId]);

  return null;
}
