"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface MemoSheet {
  id: string;
  /** Short name for screen readers */
  label: string;
  /** Anything you like. It is laid out on a 188 × 232 sheet. */
  content: ReactNode;
  /** Paper colour */
  paper?: string;
  /** Caption rendered under the sheet (stays readable when the sheet is scaled down). */
  tag?: string;
  /** When set, clicking the sheet in the open fan opens this URL instead of picking the sheet. */
  href?: string;
}

export interface MemoFolderProps {
  title?: string;
  subtitle?: string;
  /** Three sheets fan best, up to four are shown */
  sheets?: MemoSheet[];
  /** Two colours glowing through the front cover */
  glow?: [string, string];
  /** "light" renders the folder in the site's white-card palette. */
  tone?: "dark" | "light";
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

type Mode = "closed" | "peek" | "open";

/** Fine paper grain, inlined so there is no file to ship */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function MemoFolder({
  title = "Daily memo",
  subtitle = "14 March",
  sheets = [],
  glow = ["#ff4b1f", "#ff9d5c"],
  tone = "dark",
  defaultOpen = false,
  onOpenChange,
  className,
}: MemoFolderProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(defaultOpen);
  const [hover, setHover] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [hov, setHov] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const items = sheets.slice(0, 6);
  const mode: Mode = open ? "open" : hover ? "peek" : "closed";

  const toggle = (v: boolean) => {
    setOpen(v);
    if (!v) setPicked(null);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!open) return;
    const back = () => (picked ? setPicked(null) : toggle(false));
    const key = (e: KeyboardEvent) => e.key === "Escape" && back();
    const away = (e: Event) => !root.current?.contains(e.target as Node) && back();
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", away);
    };
  }, [open, picked]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Where each sheet sits. `t` runs from -1 (left) to 1 (right). */
  const place = (i: number) => {
    const t = items.length === 1 ? 0 : (i / (items.length - 1)) * 2 - 1;
    const id = items[i].id;
    const dense = items.length > 4;
    const air = hov !== null ? (dense ? 1.45 : 2.2) : 1;
    if (picked === id) return { x: 0, y: -132, rotate: 0, scale: 1.16 };
    if (picked) return { x: t * (dense ? 40 : 58), y: -34, rotate: t * 6, scale: 0.94 };
    if (mode === "open") {
      if (dense) {
        const k = i - (items.length - 1) / 2;
        return { x: k * 175 * air, y: -172 - Math.abs(k) * 9, rotate: k * 4, scale: 0.72 };
      }
      return { x: t * 88 * air, y: -138 + Math.abs(t) * 22, rotate: t * 11 * air, scale: 1 };
    }
    if (mode === "peek") return { x: t * (dense ? 18 : 26), y: -38 + Math.abs(t) * 8, rotate: t * 5, scale: 0.98 };
    return { x: t * (dense ? 6 : 9), y: -12 - (1 - Math.abs(t)) * 5, rotate: t * 1.8, scale: 0.97 };
  };
  const lid = { closed: 0, peek: -17, open: picked ? -24 : -38 }[mode];
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.55, bounce: 0.2 };

  return (
    <div ref={root} className={cn("relative h-[440px] w-full max-w-[380px] select-none", className)}>
      <div
        className="absolute bottom-4 left-1/2 h-[214px] w-[290px] -translate-x-1/2 [perspective:1100px]"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        {/* Contact shadow widens as the lid comes forward */}
        <motion.span
          aria-hidden
          className="absolute -bottom-3 left-[6%] h-7 w-[88%] rounded-[50%] bg-black/40 blur-xl dark:bg-black"
          initial={false}
          animate={{ scaleX: mode === "open" ? 1.1 : 1, opacity: mode === "open" ? 0.75 : 1 }}
          transition={spring}
        />

        {/* Back panel with its tab */}
        <svg viewBox="0 0 290 214" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <path d="M0 24C0 10.7 10.7 0 24 0h70c8 0 13 3 18 9l5 6c4 5 9 7 15 7h134c13.3 0 24 10.7 24 24v144c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24Z" className={tone === "light" ? "fill-[#e7e4de]" : "fill-[#1d1c20] dark:fill-[#2c2b30]"} />
          <path d="M1 24C1 11.3 11.3 1 24 1h70c7.6 0 12.3 2.8 17.2 8.6l5 6C120.5 20.8 125.7 23 132 23h134c12.7 0 23 10.3 23 23" fill="none" stroke="#fff" strokeOpacity="0.16" />
        </svg>

        {/* Sheets */}
        {items.map((s, i) => {
          const up = picked === s.id;
          return (
            <motion.div
              key={s.id}
              className={cn("mf-sheet absolute bottom-3 left-1/2 -ml-[94px] h-[232px] w-[188px]", up ? "z-30" : "z-10")}
              initial={false}
              animate={place(i)}
              onPointerEnter={() => setHov(i)}
              onPointerLeave={() => setHov((h) => (h === i ? null : h))}
              transition={reduce ? { duration: 0 } : { ...spring, delay: open && !picked ? i * 0.035 : 0 }}
            >
              <div
                className={cn(
                  "mf-sheet-face relative h-full overflow-hidden rounded-[14px] transition-shadow duration-300",
                  up ? "shadow-[0_30px_50px_-14px_rgba(0,0,0,0.5),0_2px_6px_rgba(0,0,0,0.12)]" : "shadow-[0_8px_18px_-8px_rgba(0,0,0,0.45),0_0_0_0.5px_rgba(0,0,0,0.1)]",
                )}
                style={{ backgroundColor: s.paper ?? "#fff" }}
              >
                <div ref={(el) => void el?.toggleAttribute("inert", !up)} className="h-full">
                  {s.content}
                </div>
                {open && !up && (s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${s.label}`}
                    className="absolute inset-0 rounded-[14px] outline-none transition-colors duration-150 hover:bg-black/5 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-zinc-900/60"
                  />
                ) : (
                  <button
                    type="button"
                    aria-label={`Read ${s.label}`}
                    onClick={() => setPicked(s.id)}
                    className="absolute inset-0 rounded-[14px] outline-none transition-colors duration-150 hover:bg-white/10 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-zinc-900/60"
                  />
                ))}
              </div>
              {s.tag && (
                <span
                  className={cn(
                    "pointer-events-none absolute left-1/2 top-full z-20 -translate-x-1/2 whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em]",
                    tone === "light" ? "text-[#1c1b19]" : "text-[#e9e7e2]"
                  )}
                  style={{ transform: `translateX(-50%) scale(${items.length > 4 ? 1 / 0.72 : 1})` }}
                >
                  {s.tag}
                </span>
              )}
            </motion.div>
          );
        })}

        {/* Front cover, hinged along the bottom edge */}
        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={`${title}, ${items.length} items. ${open ? "Close" : "Open"} folder`}
          onClick={() => (picked ? setPicked(null) : toggle(!open))}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHover(true)}
          onBlur={() => setHover(false)}
          className={cn(
            "group absolute inset-x-0 bottom-0 z-20 h-[174px] overflow-hidden rounded-[24px] text-left outline-none",
            tone === "light"
              ? "bg-[#fbfaf7] text-[#1c1b19] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08),0_-6px_18px_-8px_rgba(0,0,0,0.25)]"
              : "bg-[#141316] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_0_0_1px_rgba(255,255,255,0.07),0_-6px_18px_-8px_rgba(0,0,0,0.55)] dark:bg-[#212024]"
          )}
          style={{ transformOrigin: "50% 100%" }}
          initial={false}
          animate={{ rotateX: reduce ? 0 : lid, opacity: reduce && open ? 0.92 : 1 }}
          whileTap={open ? undefined : { scale: 0.985 }}
          transition={spring}
        >
          {/* Light pooling along the top edge: one wide warm band with a hotter core on each side */}
          <span
            aria-hidden
            className="absolute inset-0"
            style={{
              background: [
                `radial-gradient(70% 92% at 4% -10%, ${glow[0]} 0%, color-mix(in oklab, ${glow[0]} 55%, transparent) 46%, transparent 100%)`,
                `radial-gradient(64% 80% at 100% -14%, ${glow[1]} 0%, color-mix(in oklab, ${glow[1]} 50%, transparent) 46%, transparent 100%)`,
                `linear-gradient(176deg, color-mix(in oklab, ${glow[0]} 62%, ${glow[1]}) -8%, color-mix(in oklab, ${glow[0]} 44%, transparent) 26%, transparent 66%)`,
              ].join(","),
            }}
          />
          <span aria-hidden className="absolute inset-0 opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
          <span aria-hidden className={cn("absolute inset-0", tone === "light" ? "bg-[linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0)_22%,rgba(0,0,0,.05))]" : "bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0)_22%,rgba(0,0,0,0.2))]")} />
          {/* Stitching, a hair inside the edge */}
          <span aria-hidden className={cn("absolute inset-[7px] rounded-[18px] border border-dashed", tone === "light" ? "border-black/10" : "border-white/[0.17]")} />
          <span aria-hidden className={cn("absolute inset-0 rounded-[24px] ring-inset group-focus-visible:ring-2", tone === "light" ? "ring-black/20" : "ring-white/70")} />
          <span className="absolute inset-x-5 bottom-[18px] flex items-end justify-between">
            <span>
              <span className="block text-[22px] font-semibold leading-7 tracking-[-0.03em]">{title}</span>
              <span className={cn("block text-[13.5px] font-medium", tone === "light" ? "text-[#1c1b19]/60" : "text-white/70")}>{subtitle}</span>
            </span>
            <span className={cn("relative h-5 min-w-14 text-right text-[13.5px] font-medium tabular-nums", tone === "light" ? "text-[#1c1b19]/60" : "text-white/70")}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={picked ? "back" : open ? "close" : "n"}
                  className="absolute right-0 whitespace-nowrap"
                  initial={{ opacity: 0, filter: "blur(3px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(3px)" }}
                  transition={{ duration: 0.18 }}
                >
                  {picked ? "Put back" : open ? "Close" : `${items.length} items`}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.button>
      </div>
    </div>
  );
}

export default MemoFolder;
