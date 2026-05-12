"use client";

import { motion } from "framer-motion";
import { FloatingBlobs, Item, Kicker, SlideFrame, Stagger } from "./_frame";

export function SlideTrendsIntro() {
  return (
    <SlideFrame kicker="Chapter 2">
      <FloatingBlobs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>Chapter 2 · the meat</Kicker>
        <h2 className="text-[clamp(3rem,9vw,9rem)] font-bold leading-[0.9]">
          5 trends
          <br />
          <span className="gradient-text">rewriting everything.</span>
        </h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex flex-wrap justify-center gap-3 text-sm"
        >
          {[
            "Generative AI",
            "AI Agents",
            "AI in Defence",
            "AI in Everyday India",
            "Edge AI",
          ].map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.15 }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80"
            >
              0{i + 1} · {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideFrame>
  );
}

function _TrendHeader({
  num,
  title,
  tag,
}: {
  num: string;
  title: string;
  tag: string;
}) {
  return (
    <>
      <div className="flex items-center gap-4">
        <div className="gradient-text font-mono text-6xl font-bold">{num}</div>
        <div className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
          {tag}
        </div>
      </div>
      <h2 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95]">
        {title}
      </h2>
    </>
  );
}

export function SlideGenAI() {
  return (
    <SlideFrame kicker="Trend 01">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">01</div>
          <div className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
            Generative AI
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95]">
          Machines that{" "}
          <span className="gradient-text">create.</span>
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                t: "Text",
                d: "ChatGPT, Claude, Gemini",
                ex: "Write an essay, code a website, explain physics",
                c: "from-blue-500/20 to-blue-500/5 border-blue-400/30",
              },
              {
                t: "Images",
                d: "Midjourney, DALL·E, Stable Diffusion",
                ex: "A tiger wearing an NCC uniform — done in 10 seconds",
                c: "from-purple-500/20 to-purple-500/5 border-purple-400/30",
              },
              {
                t: "Video",
                d: "Sora, Veo, Runway",
                ex: "Type a sentence → get a 30-second movie clip",
                c: "from-pink-500/20 to-pink-500/5 border-pink-400/30",
              },
              {
                t: "Audio",
                d: "ElevenLabs, Suno",
                ex: "Clone any voice, compose a full song from a prompt",
                c: "from-amber-500/20 to-amber-500/5 border-amber-400/30",
              },
            ].map((m) => (
              <Item key={m.t}>
                <div
                  className={`h-full rounded-2xl border bg-gradient-to-br ${m.c} p-5`}
                >
                  <div className="text-3xl font-bold">{m.t}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                    {m.d}
                  </div>
                  <div className="mt-4 text-sm text-white/70">{m.ex}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-white/40">
            Why it matters
          </div>
          <div className="mt-2 text-2xl font-semibold">
            For the first time in history,{" "}
            <span className="gradient-text">creativity is on tap.</span>
          </div>
          <div className="mt-2 text-white/70">
            A student in Vaikom can now produce a Hollywood-quality poster, a
            full song, or a published essay — with a laptop and a prompt.
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideAgents() {
  return (
    <SlideFrame kicker="Trend 02">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">02</div>
          <div className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
            AI Agents
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95]">
          Not just answers.{" "}
          <span className="gradient-text">Actions.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Stagger delay={0.3}>
            <Item>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Old AI
                </div>
                <div className="mt-2 text-2xl font-bold">
                  "What's the weather?"
                </div>
                <div className="mt-2 text-white/60">→ It tells you.</div>
              </div>
            </Item>
            <Item>
              <div className="mt-4 rounded-2xl border border-purple-400/40 bg-purple-500/10 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-purple-200">
                  AI Agent
                </div>
                <div className="mt-2 text-2xl font-bold">
                  "Book me a train to Kochi next weekend."
                </div>
                <div className="mt-3 space-y-1.5 text-sm text-white/70">
                  <div>→ Checks your calendar</div>
                  <div>→ Searches IRCTC</div>
                  <div>→ Compares prices</div>
                  <div>→ Books the ticket</div>
                  <div>→ Adds it to Google Maps</div>
                </div>
              </div>
            </Item>
          </Stagger>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-transparent p-8">
            <div className="text-xs uppercase tracking-[0.25em] text-white/40">
              Real agents shipping in 2026
            </div>
            <ul className="mt-4 space-y-4">
              {[
                {
                  t: "Claude Computer Use",
                  d: "AI that controls a laptop like a human — clicks, types, navigates.",
                },
                {
                  t: "ChatGPT Operator",
                  d: "Browses websites, fills forms, makes purchases on your behalf.",
                },
                {
                  t: "Cursor / GitHub Copilot",
                  d: "AI agents that write, test, and ship entire features of code.",
                },
                {
                  t: "Devin",
                  d: "Autonomous software engineer — given a task, it just... does it.",
                },
              ].map((a) => (
                <li key={a.t} className="flex gap-4">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />
                  <div>
                    <div className="text-lg font-semibold">{a.t}</div>
                    <div className="text-sm text-white/60">{a.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center text-xl text-white/60"
        >
          2024 was the year AI talked. <br />
          <span className="text-white">
            2026 is the year AI{" "}
            <span className="gradient-text font-bold">does things.</span>
          </span>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
