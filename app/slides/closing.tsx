"use client";

import { motion } from "framer-motion";
import { FloatingOrbs, Item, Kicker, SlideFrame, Stagger } from "./_frame";

export function SlideAction() {
  const tools = [
    { t: "ChatGPT", u: "chat.openai.com", d: "Best all-rounder for writing, ideas, math, coding." },
    { t: "Claude", u: "claude.ai", d: "Best for long documents, nuanced reasoning, creative writing." },
    { t: "Gemini", u: "gemini.google.com", d: "Integrated with Gmail, Docs, YouTube. Good for everyday stuff." },
    { t: "Perplexity", u: "perplexity.ai", d: "AI-powered search with sources. Your new Google for research." },
  ];

  return (
    <SlideFrame kicker="Chapter 6">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>chapter 6 · what YOU can do</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95] text-slate-900">
          Start <span className="gradient-text">today.</span>{" "}
          All free.
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {tools.map((tool) => (
              <Item key={tool.t}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg hover:border-blue-300">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="text-3xl font-bold text-slate-800">{tool.t}</div>
                    <div className="font-mono text-sm text-slate-400">{tool.u}</div>
                  </div>
                  <div className="mt-2 text-slate-600">{tool.d}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center text-lg text-amber-900"
        >
          <span className="font-semibold">Homework for tonight:</span> Open any
          one of these. Ask it to explain something from your class in a way
          you'd actually enjoy reading.
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideLearn() {
  const resources = [
    { t: "NPTEL", u: "nptel.ac.in", d: "Free IIT/IISc courses. 'Intro to Machine Learning' is a great start.", badge: "Govt. of India" },
    { t: "Google AI Essentials", u: "grow.google", d: "Short, free, certificate at the end. No math needed.", badge: "Beginner" },
    { t: "Khan Academy", u: "khanacademy.org", d: "AI for younger learners — visual, interactive, free.", badge: "School-friendly" },
    { t: "3Blue1Brown", u: "youtube.com", d: "The most beautiful YouTube series on how neural networks actually work.", badge: "YouTube" },
    { t: "Fast.ai", u: "fast.ai", d: "Practical deep learning. When you're ready to build your own models.", badge: "Advanced" },
    { t: "AI4Bharat", u: "ai4bharat.iitm.ac.in", d: "Contribute to open Indian-language AI research from IIT Madras.", badge: "India-first" },
  ];

  return (
    <SlideFrame kicker="Resources">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>go deeper · free resources</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          Want to <span className="gradient-text">actually learn it?</span>
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <Item key={r.t}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-200 hover:shadow-md">
                  <span className="inline-block rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] uppercase tracking-widest text-slate-500">
                    {r.badge}
                  </span>
                  <div className="mt-3 text-xl font-bold text-slate-800">{r.t}</div>
                  <div className="font-mono text-xs text-slate-400">{r.u}</div>
                  <div className="mt-2 text-sm text-slate-600">{r.d}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>
      </div>
    </SlideFrame>
  );
}

export function SlideTakeaway() {
  return (
    <SlideFrame kicker="The One Line">
      <FloatingOrbs />
      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <Kicker>if you remember only one thing</Kicker>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-4 text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[1.05] text-slate-900"
        >
          AI won't <span className="text-slate-300 line-through">replace</span>{" "}
          you.
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[1.05] text-slate-900"
        >
          But someone <span className="gradient-text">using AI</span>
          <br />
          very likely will.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-14 text-2xl font-semibold text-slate-700"
        >
          Be that someone.
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlideQA() {
  return (
    <SlideFrame kicker="Q&A">
      <FloatingOrbs />
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <div className="relative mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-blue-400 pulse-ring" />
          <span
            className="absolute inset-0 rounded-full border-2 border-purple-400 pulse-ring"
            style={{ animationDelay: "0.6s" }}
          />
          <span className="text-5xl text-slate-800">?</span>
        </div>

        <h2 className="text-[clamp(4rem,12vw,10rem)] font-bold leading-[0.9] text-slate-900">
          Your <span className="gradient-text">turn.</span>
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-xl text-slate-600"
        >
          Hands up. No question is too basic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-wrap justify-center gap-3 text-sm"
        >
          {[
            "How does it really work?",
            "Will AI take my dream job?",
            "Is it safe?",
            "What should I learn first?",
            "Can I build one?",
          ].map((q) => (
            <span
              key={q}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-600"
            >
              "{q}"
            </span>
          ))}
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideThanks() {
  return (
    <SlideFrame kicker="Thank you">
      <FloatingOrbs />
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <Kicker>that's all · fair winds</Kicker>
        <h2 className="text-[clamp(4rem,12vw,11rem)] font-bold leading-[0.9]">
          <span className="gradient-text-india">Thank you.</span>
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-2xl text-slate-700"
        >
          Go build something.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-sm uppercase tracking-[0.3em] text-slate-400"
        >
          IBM × NCC · Lisieux English School, Vaikom
          <br />
          13 May 2026 · "Shaṁ No Varuṇaḥ"
        </motion.p>
      </div>
    </SlideFrame>
  );
}
