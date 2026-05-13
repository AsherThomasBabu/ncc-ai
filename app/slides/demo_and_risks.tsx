"use client";

import { motion } from "framer-motion";
import { FloatingOrbs, Kicker, SlideFrame } from "./_frame";

export function SlideLiveDemo() {
  return (
    <SlideFrame kicker="Live Demo">
      <FloatingOrbs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>chapter 4 · live demo</Kicker>
        <h2 className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] text-slate-900">
          Let's <span className="gradient-text">actually</span>
          <br />
          talk to an AI.
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-slate-50 p-8 text-left shadow-lg"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-amber-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
            <div className="ml-3 text-xs text-slate-400">chat.claude.ai</div>
          </div>
          <div className="mt-6 space-y-4 font-mono text-lg">
            <div className="text-slate-400">{"// ideas to try →"}</div>
            <Prompt text="Write a poem about the Indian Navy in Malayalam." />
            <Prompt text="Explain quantum entanglement to a 14-year-old." />
            <Prompt text="What are 3 dangers of AI a 15-year-old should know?" />
            <Prompt text="Act as an NCC instructor. Quiz me on naval ranks." />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-10 text-xl text-slate-600"
        >
          🙋 Who wants to suggest the next prompt?{" "}
          <span className="font-semibold text-slate-800">Raise your hand.</span>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

function Prompt({ text }: { text: string }) {
  return (
    <div className="flex gap-3">
      <span className="gradient-text font-bold">&gt;</span>
      <span className="text-slate-800">{text}</span>
    </div>
  );
}

export function SlideRisks() {
  return (
    <SlideFrame kicker="Chapter 5">
      <FloatingOrbs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>chapter 5 · the flip side</Kicker>
        <h2 className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] text-slate-900">
          But AI isn't all
          <br />
          <span className="gradient-text">sunshine.</span>
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-10 max-w-3xl text-xl text-slate-600"
        >
          Every powerful tool in history — fire, nuclear energy, the
          internet — came with a shadow side. AI is no different.
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlideDeepfakes() {
  const risks = [
    {
      t: "Deepfakes",
      d: "Fake videos of politicians, officers, even your classmates — indistinguishable from real.",
      stat: "96%",
      statLabel: "of deepfakes online are non-consensual",
    },
    {
      t: "Misinformation at scale",
      d: "AI generates thousands of fake news articles per minute in any language, including Malayalam.",
      stat: "5×",
      statLabel: "faster spread than real news",
    },
    {
      t: "Job displacement",
      d: "Translation, basic coding, data entry, customer support — being automated right now.",
      stat: "40%",
      statLabel: "of global jobs affected (IMF)",
    },
    {
      t: "AI bias",
      d: "AI trained on biased data makes biased decisions — in hiring, policing, banking.",
      stat: "3×",
      statLabel: "higher error for darker skin in face recognition",
    },
  ];

  return (
    <SlideFrame kicker="Risks">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>the shadow side</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          Four dangers{" "}
          <span className="gradient-text">worth knowing.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {risks.map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-5 rounded-2xl border border-red-200 bg-red-50 p-6"
            >
              <div className="flex-shrink-0">
                <div className="gradient-text text-4xl font-bold">
                  {r.stat}
                </div>
                <div className="mt-1 w-24 text-[10px] uppercase tracking-wider text-slate-500">
                  {r.statLabel}
                </div>
              </div>
              <div>
                <div className="text-xl font-bold text-slate-800">{r.t}</div>
                <div className="mt-1 text-sm text-slate-600">{r.d}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

export function SlideEthics() {
  return (
    <SlideFrame kicker="The Responsibility">
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <Kicker>the NCC angle</Kicker>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1] text-slate-900"
        >
          AI is a tool.
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1] text-slate-900"
        >
          Like any <span className="gradient-text-india">weapon.</span>
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1] text-slate-900"
        >
          It depends on{" "}
          <span className="gradient-text">who wields it.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-14 text-xl text-slate-600"
        >
          You will be among the first generation of officers with AI as a
          standard tool in your arsenal. Wield it with the same discipline
          you'd use any other.
        </motion.p>
      </div>
    </SlideFrame>
  );
}
