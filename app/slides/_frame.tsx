"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SlideFrame({
  children,
  className = "",
  kicker,
}: {
  children: ReactNode;
  className?: string;
  kicker?: string;
}) {
  return (
    <section
      className={`relative h-full w-full overflow-hidden grid-bg bg-white ${className}`}
    >
      <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-10 py-5 text-xs uppercase tracking-[0.25em] text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
          <span>IBM × NCC · Vaikom · 13 May 2026</span>
        </div>
        <div className="hidden md:block">{kicker ?? "Latest Trends in AI"}</div>
      </div>

      <div className="relative z-10 flex h-full w-full items-center justify-center px-10 pt-16 pb-12">
        {children}
      </div>
    </section>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-slate-500"
    >
      {children}
    </motion.div>
  );
}

export function BigTitle({ children }: { children: ReactNode }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-slate-900"
    >
      {children}
    </motion.h1>
  );
}

export function Subtitle({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mt-6 max-w-4xl text-[clamp(1.1rem,2vw,1.6rem)] leading-snug text-slate-600"
    >
      {children}
    </motion.p>
  );
}

export function Stagger({
  children,
  delay = 0.15,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.08, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[40rem] w-[40rem] rounded-full bg-blue-100/60 blur-3xl float-slow" />
      <div
        className="absolute top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-purple-100/60 blur-3xl float-slow"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute -bottom-32 left-1/3 h-[32rem] w-[32rem] rounded-full bg-amber-100/40 blur-3xl float-slow"
        style={{ animationDelay: "3s" }}
      />
    </div>
  );
}

export function ImagePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`img-placeholder p-6 text-center ${className}`}>
      <div>
        <div className="text-4xl">🖼️</div>
        <div className="mt-2 text-sm text-slate-400">{label}</div>
      </div>
    </div>
  );
}
