"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which of the given element ids is currently in view, using the
 * first id in list order that intersects the top of the viewport.
 * Drives the SidePanel scroll-spy (C6).
 */
export function useActiveSection(ids: string[]): string | null {
  const key = ids.join("|");
  const [active, setActive] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (typeof window === "undefined" || list.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        for (const id of list) {
          if (visible.has(id)) {
            if (active !== id) setActive(id);
            return;
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    const els = list
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [key, active]);

  return active;
}
