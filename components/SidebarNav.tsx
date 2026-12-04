"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * Desktop sidebar navigation with IntersectionObserver-driven active section tracking
 * and animated indicator bar expansion.
 */
export function SidebarNav() {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0]?.id ?? "about");

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId = "";
        let bestRatio = -1;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio > 0 && bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener("scroll", handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBottom);
    };
  }, []);

  return (
    <nav className="nav hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-14 w-max">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className="group flex items-center py-3 focus-visible:outline-none"
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={cn(
                    "mr-4 h-px transition-all motion-reduce:transition-none",
                    isActive
                      ? "w-16 bg-slate-200"
                      : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200"
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest transition-colors",
                    isActive
                      ? "text-slate-200"
                      : "text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200"
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
