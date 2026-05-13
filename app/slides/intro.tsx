"use client";

import { motion } from "framer-motion";
import {
  BigTitle,
  FloatingOrbs,
  ImagePlaceholder,
  Item,
  Kicker,
  SlideFrame,
  Stagger,
  Subtitle,
} from "./_frame";

export function SlideTitle() {
  return (
    <SlideFrame>
      <FloatingOrbs />
      <div className="relative z-10 flex w-full flex-col items-start">
        <Kicker>
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          IBM Lecture · Naval NCC Cadets
        </Kicker>

        <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight text-slate-900">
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
          className="absolute bottom-0 right-0 text-xs text-slate-400"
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
      <div className="text-[0.65rem] uppercase tracking-[0.25em] text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-lg font-medium text-slate-800">{value}</div>
    </div>
  );
}

export function SlideHook() {
  return (
    <SlideFrame kicker="Hook">
      <FloatingOrbs />
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-[clamp(1rem,1.6vw,1.3rem)] uppercase tracking-[0.4em] text-slate-400"
        >
          A simple question
        </motion.div>

        <h2 className="max-w-6xl text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[1.05] tracking-tight text-slate-900">
          How many of you used AI{" "}
          <span className="gradient-text">this week?</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 text-xl text-slate-500"
        >
          🙋 Raise your hand — be honest.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-14 max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-6 text-lg text-slate-600"
        >
          Google search · Instagram reels · YouTube recommendations · UPI fraud
          checks · Voice typing · Camera filters · Spam filtering
          <br />
          <span className="mt-3 inline-block font-semibold text-slate-800">
            You used AI <span className="gradient-text font-bold">dozens</span>{" "}
            of times today — before you walked in here.
          </span>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideAIEvolution() {
  const milestones = [
    { year: "1950", event: "Turing asks 'Can machines think?'", era: "Theory" },
    { year: "1997", event: "Deep Blue beats Kasparov at chess", era: "Games" },
    { year: "2012", event: "Deep learning revolution begins", era: "Vision" },
    { year: "2016", event: "AlphaGo beats world champion at Go", era: "Strategy" },
    { year: "2022", event: "ChatGPT launches — AI goes mainstream", era: "Language" },
    { year: "2024", event: "Video generation, AI agents emerge", era: "Creation" },
    { year: "2026", event: "Agents take actions autonomously", era: "Action" },
  ];

  return (
    <SlideFrame kicker="Timeline">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>75 years in 30 seconds</Kicker>
        <BigTitle>
          The road to <span className="gradient-text">here.</span>
        </BigTitle>

        <Stagger delay={0.3}>
          <div className="relative mt-12">
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-amber-500" />
            <div className="space-y-5">
              {milestones.map((m) => (
                <Item key={m.year}>
                  <div className="flex items-center gap-5 pl-3">
                    <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-blue-500 bg-white">
                      <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    </div>
                    <div className="font-mono text-2xl font-bold text-blue-600">
                      {m.year}
                    </div>
                    <div className="text-xl text-slate-700">{m.event}</div>
                    <div className="ml-auto rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs text-slate-500">
                      {m.era}
                    </div>
                  </div>
                </Item>
              ))}
            </div>
          </div>
        </Stagger>
      </div>
    </SlideFrame>
  );
}

export function SlideAgenda() {
  const items = [
    { no: "01", title: "How AI actually works", time: "12 min" },
    { no: "02", title: "Key trends: GenAI, Agents, Defence", time: "8 min" },
    { no: "03", title: "Prompt engineering — talk to AI like a pro", time: "11 min" },
    { no: "04", title: "Live demo — you pick the prompts", time: "15 min" },
    { no: "05", title: "The flip side — risks & ethics", time: "6 min" },
    { no: "06", title: "What YOU can do + Q&A", time: "8 min" },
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
                <div className="group flex items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-lg">
                  <div className="gradient-text font-mono text-4xl font-bold tabular-nums">
                    {it.no}
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl font-semibold text-slate-800">{it.title}</div>
                  </div>
                  <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500">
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
