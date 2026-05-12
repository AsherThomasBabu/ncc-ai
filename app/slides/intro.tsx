"use client";

import { motion } from "framer-motion";
import {
  BigTitle,
  FloatingBlobs,
  Item,
  Kicker,
  SlideFrame,
  Stagger,
  Subtitle,
} from "./_frame";

export function SlideTitle() {
  return (
    <SlideFrame>
      <FloatingBlobs />
      <div className="relative z-10 flex w-full flex-col items-start">
        <Kicker>
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          IBM Lecture · Naval NCC Cadets
        </Kicker>

        <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight">
          Latest Trends in{" "}
          <span className="gradient-text">AI</span>
        </h1>

        <Subtitle>
          A one-hour tour through the machines that are quietly rewriting the
          world — and what that means for you.
        </Subtitle>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 grid grid-cols-2 gap-x-16 gap-y-4 text-sm md:grid-cols-4"
        >
          <Detail label="Date" value="13 May 2026" />
          <Detail label="Time" value="11:30 – 12:30" />
          <Detail label="Venue" value="Lisieux, Vaikom" />
          <Detail label="Speaker" value="Asher" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-0 right-0 text-xs text-white/30"
        >
          Press → or Space to advance · F for fullscreen
        </motion.div>
      </div>
    </SlideFrame>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[0.65rem] uppercase tracking-[0.25em] text-white/40">
        {label}
      </div>
      <div className="mt-1 text-lg font-medium text-white/90">{value}</div>
    </div>
  );
}

export function SlideHook() {
  return (
    <SlideFrame kicker="Hook">
      <FloatingBlobs />
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-[clamp(1rem,1.6vw,1.3rem)] uppercase tracking-[0.4em] text-white/50"
        >
          A simple question
        </motion.div>

        <h2 className="max-w-6xl text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[1.05] tracking-tight">
          How many of you used AI{" "}
          <span className="gradient-text">this week?</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 text-xl text-white/60"
        >
          (raise your hand — be honest)
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-20 max-w-3xl text-lg text-white/50"
        >
          Google search. Instagram reels. YouTube recommendations. UPI fraud
          checks. Voice typing. Camera filters.
          <br />
          <span className="mt-3 inline-block text-white/80">
            You used AI <span className="gradient-text font-bold">dozens</span>{" "}
            of times today — before you walked in here.
          </span>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideAgenda() {
  const items = [
    { no: "01", title: "What even is AI?", time: "10 min" },
    { no: "02", title: "The big trends right now", time: "20 min" },
    { no: "03", title: "Live demo", time: "10 min" },
    { no: "04", title: "The flip side — risks", time: "8 min" },
    { no: "05", title: "What YOU can do", time: "5 min" },
    { no: "06", title: "Questions", time: "5 min" },
  ];

  return (
    <SlideFrame kicker="Agenda">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>the next 60 minutes</Kicker>
        <BigTitle>
          Here's the <span className="gradient-text">plan.</span>
        </BigTitle>

        <Stagger delay={0.3}>
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((it) => (
              <Item key={it.no}>
                <div className="group flex items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-white/20 hover:bg-white/[0.05]">
                  <div className="gradient-text font-mono text-4xl font-bold tabular-nums">
                    {it.no}
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl font-semibold">{it.title}</div>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                    {it.time}
                  </div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>
      </div>
    </SlideFrame>
  );
}
