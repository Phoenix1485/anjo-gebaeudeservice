"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Button } from "./button";
import { Icon } from "./icons";

const dismissAfter = 6000;

type Notice = {
  revision: number;
  tone: "success" | "error";
  message: string;
};

type Props = {
  notice: Notice | null;
  pendingMessage: string;
  closeLabel: string;
  returnFocus: () => void;
};

function Toast({ notice, closeLabel, returnFocus }: Omit<Props, "notice" | "pendingMessage"> & { notice: Notice }) {
  const [open, setOpen] = useState(true);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const remaining = useRef(dismissAfter);
  const closeButton = useRef<HTMLButtonElement>(null);
  const paused = focused || hovered;

  useEffect(() => {
    if (!open || paused) return;
    const started = performance.now();
    const timer = window.setTimeout(() => setOpen(false), remaining.current);
    return () => {
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
      window.clearTimeout(timer);
    };
  }, [open, paused]);

  function dismiss() {
    if (document.activeElement === closeButton.current) returnFocus();
    setOpen(false);
  }

  return (
    <div
      className="status-toast"
      data-tone={notice.tone}
      data-open={open || undefined}
      data-paused={paused || undefined}
      inert={!open}
      style={{ "--toast-duration": `${dismissAfter}ms` } as CSSProperties}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
    >
      <span className="status-toast-icon"><Icon name={notice.tone === "success" ? "check" : "alert"} /></span>
      <p>{notice.message}</p>
      <Button
        className="status-toast-close"
        icon="close"
        aria-label={closeLabel}
        ref={closeButton}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onClick={dismiss}
      />
      <span className="status-toast-progress" aria-hidden="true"><span /></span>
    </div>
  );
}

export function StatusToast({ notice, pendingMessage, closeLabel, returnFocus }: Props) {
  return (
    <>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{notice?.message ?? pendingMessage}</p>
      {notice && <Toast key={notice.revision} notice={notice} closeLabel={closeLabel} returnFocus={returnFocus} />}
    </>
  );
}
