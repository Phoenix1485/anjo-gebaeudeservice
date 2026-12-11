"use client";

import { usePathname } from "next/navigation";
import { createContext, type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Button, ButtonInner } from "./button";

const minimumVisibleMs = 450;
const navigationTimeoutMs = 1800;
const exitTimeoutMs = 860;

export const PageLoadingContext = createContext<((href: string, label: string) => void) | null>(null);

type Props = {
  name: string;
  icon: string;
  status: string;
  skipLabel: string;
  children: ReactNode;
};

type Loading = { phase: "initial" | "navigation" | "exit"; label: string };

function restorePageFocus(loader: HTMLDivElement | null) {
  if (loader?.contains(document.activeElement)) {
    document.getElementById("inhalt")?.focus({ preventScroll: true });
  }
}

export function PageLoader({ name, icon, status, skipLabel, children }: Props) {
  const pathname = usePathname();
  const screen = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState<Loading | null>({ phase: "initial", label: status });
  const navigation = useRef<{ from: string; startedAt: number } | null>(null);
  const finishTimer = useRef<number>(undefined);
  const deadlineTimer = useRef<number>(undefined);

  const clearTimers = useCallback(() => {
    window.clearTimeout(finishTimer.current);
    window.clearTimeout(deadlineTimer.current);
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    navigation.current = null;
    restorePageFocus(screen.current);
    setLoading(null);
  }, [clearTimers]);

  const finish = useCallback(() => {
    const loader = screen.current;
    if (!loader || getComputedStyle(loader).visibility === "hidden" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dismiss();
      return;
    }

    clearTimers();
    navigation.current = null;
    restorePageFocus(loader);
    setLoading(current => current && { ...current, phase: "exit" });
    deadlineTimer.current = window.setTimeout(dismiss, exitTimeoutMs);
  }, [clearTimers, dismiss]);

  const startNavigation = useCallback((href: string, label: string) => {
    const from = window.location.pathname;
    if (new URL(href, window.location.href).pathname === from) return;

    clearTimers();
    navigation.current = { from, startedAt: performance.now() };
    setLoading({ phase: "navigation", label });
    deadlineTimer.current = window.setTimeout(dismiss, navigationTimeoutMs);
  }, [clearTimers, dismiss]);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-page-reload")) {
      dismiss();
    } else {
      const firstPaint = performance.getEntriesByName("first-contentful-paint", "paint")[0]?.startTime;
      const elapsed = firstPaint === undefined ? 0 : performance.now() - firstPaint;
      finishTimer.current = window.setTimeout(finish, Math.max(0, minimumVisibleMs - elapsed));
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && screen.current?.hasAttribute("data-phase")) dismiss();
    }

    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("keydown", dismissOnEscape);
      clearTimers();
    };
  }, [clearTimers, dismiss, finish]);

  useEffect(() => {
    const pending = navigation.current;
    if (!pending || pathname === pending.from) return;

    const remaining = minimumVisibleMs - (performance.now() - pending.startedAt);
    window.clearTimeout(finishTimer.current);
    finishTimer.current = window.setTimeout(finish, Math.max(0, remaining));
  }, [pathname, finish]);

  return (
    <PageLoadingContext.Provider value={startNavigation}>
      <div
        className="page-loader"
        data-phase={loading?.phase}
        inert={!loading || loading.phase === "exit"}
        onAnimationEnd={event => {
          if (loading?.phase === "exit" && event.target === event.currentTarget && event.animationName === "page-loader-reveal") dismiss();
        }}
        ref={screen}
      >
        <div className="page-loader-content">
          <div className="page-loader-mark" aria-hidden="true" style={{ "--page-loader-logo": `url("${icon}")` } as CSSProperties}>
            <span className="page-loader-sheen" />
          </div>
          <p className="page-loader-name">{name}</p>
          <p className="page-loader-status" role="status">{loading?.label ?? status}</p>
          <Button appearance="secondary" onClick={dismiss} data-underline>
            <ButtonInner><span className="underline-label">{skipLabel}</span></ButtonInner>
          </Button>
        </div>
      </div>
      {children}
    </PageLoadingContext.Provider>
  );
}
