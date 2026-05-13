"use client";

import { motion } from "framer-motion";
import { FloatingOrbs, ImagePlaceholder, Item, Kicker, SlideFrame, Stagger } from "./_frame";

export function SlideTrendsIntro() {
  return (
    <SlideFrame kicker="Chapter 2">
      <FloatingOrbs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>Chapter 2 · the meat</Kicker>
        <h2 className="text-[clamp(3rem,9vw,9rem)] font-bold leading-[0.9] text-slate-900">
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
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 shadow-sm"
            >
              0{i + 1} · {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideGenAI() {
  return (
    <SlideFrame kicker="Trend 01">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">01</div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
            Generative AI
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95] text-slate-900">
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
                c: "border-blue-200 bg-blue-50",
                tc: "text-blue-700",
              },
              {
                t: "Images",
                d: "Midjourney, DALL·E, Stable Diffusion",
                ex: "A tiger in NCC uniform — done in 10 seconds",
                c: "border-purple-200 bg-purple-50",
                tc: "text-purple-700",
              },
              {
                t: "Video",
                d: "Sora, Veo, Runway",
                ex: "Type a sentence → get a 30-second movie clip",
                c: "border-pink-200 bg-pink-50",
                tc: "text-pink-700",
              },
              {
                t: "Audio & Music",
                d: "ElevenLabs, Suno, Udio",
                ex: "Clone a voice, compose a full song from text",
                c: "border-amber-200 bg-amber-50",
                tc: "text-amber-700",
              },
            ].map((m) => (
              <Item key={m.t}>
                <div className={`h-full rounded-2xl border ${m.c} p-5`}>
                  <div className={`text-3xl font-bold ${m.tc}`}>{m.t}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                    {m.d}
                  </div>
                  <div className="mt-4 text-sm text-slate-600">{m.ex}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
            Why it matters
          </div>
          <div className="mt-2 text-2xl font-semibold text-slate-800">
            For the first time in history,{" "}
            <span className="gradient-text">creativity is on tap.</span>
          </div>
          <div className="mt-2 text-slate-600">
            A student in Vaikom can now produce a Hollywood-quality poster, a
            full song, or a published essay — with a laptop and a prompt.
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideGenAIExamples() {
  return (
    <SlideFrame kicker="Trend 01 · Examples">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>GenAI in action</Kicker>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[0.95] text-slate-900">
          Before & After — <span className="gradient-text">What AI Can Do Now</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <ImagePlaceholder label="Show a DALL-E/Midjourney generated image" className="h-40 mb-4" />
            <div className="text-lg font-bold text-slate-800">Image Generation</div>
            <div className="mt-1 text-sm text-slate-500">
              Prompt: "An NCC cadet on a naval ship at sunset, cinematic"
            </div>
            <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-2 font-mono text-xs text-blue-700">
              Time: ~10 seconds · Cost: Free
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <ImagePlaceholder label="Show a Sora/Veo video still" className="h-40 mb-4" />
            <div className="text-lg font-bold text-slate-800">Video Generation</div>
            <div className="mt-1 text-sm text-slate-500">
              Prompt: "A drone's-eye-view of the Kerala backwaters, golden hour"
            </div>
            <div className="mt-3 rounded-lg border border-purple-200 bg-purple-50 p-2 font-mono text-xs text-purple-700">
              30-second clip from text alone
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <ImagePlaceholder label="Show a Suno music generation screenshot" className="h-40 mb-4" />
            <div className="text-lg font-bold text-slate-800">Music Generation</div>
            <div className="mt-1 text-sm text-slate-500">
              Prompt: "Patriotic Indian anthem, orchestral, uplifting"
            </div>
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-2 font-mono text-xs text-amber-700">
              Full song in 30 seconds
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-lg text-slate-600"
        >
          💡 <span className="font-semibold">All of these were impossible 3 years ago.</span> Now anyone with internet can do them for free.
        </motion.p>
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
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
            AI Agents
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95] text-slate-900">
          Not just answers.{" "}
          <span className="gradient-text">Actions.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Stagger delay={0.3}>
            <Item>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  Old AI (chatbot)
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-800">
                  "What's the weather in Kochi?"
                </div>
                <div className="mt-2 text-slate-500">→ It tells you. That's it.</div>
              </div>
            </Item>
            <Item>
              <div className="mt-4 rounded-2xl border border-purple-200 bg-purple-50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-purple-600">
                  AI Agent (2026)
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-800">
                  "Book me a train to Kochi next weekend."
                </div>
                <div className="mt-3 space-y-1.5 text-sm text-slate-700">
                  <div>✅ Checks your calendar</div>
                  <div>✅ Searches IRCTC</div>
                  <div>✅ Compares prices and times</div>
                  <div>✅ Books the ticket</div>
                  <div>✅ Adds it to Google Calendar</div>
                </div>
              </div>
            </Item>
          </Stagger>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm"
          >
            <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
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
                  d: "Autonomous software engineer — given a task, it just... builds it.",
                },
              ].map((a) => (
                <li key={a.t} className="flex gap-4">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(124,58,237,0.5)]" />
                  <div>
                    <div className="text-lg font-semibold text-slate-800">{a.t}</div>
                    <div className="text-sm text-slate-500">{a.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function SlideAgentsExamples() {
  return (
    <SlideFrame kicker="Trend 02 · Deeper">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>how agents work</Kicker>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[0.95] text-slate-900">
          The <span className="gradient-text">Think → Plan → Act</span> loop
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 text-center"
          >
            <div className="text-5xl">🧠</div>
            <div className="mt-4 text-2xl font-bold text-blue-700">Think</div>
            <div className="mt-2 text-slate-600">
              Understands your goal, breaks it into sub-tasks
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-6 text-center"
          >
            <div className="text-5xl">📋</div>
            <div className="mt-4 text-2xl font-bold text-purple-700">Plan</div>
            <div className="mt-2 text-slate-600">
              Decides which tools to use, in what order
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 text-center"
          >
            <div className="text-5xl">⚡</div>
            <div className="mt-4 text-2xl font-bold text-amber-700">Act</div>
            <div className="mt-2 text-slate-600">
              Executes actions, checks results, adjusts
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center"
        >
          <div className="text-lg text-slate-800">
            2024 was the year AI <span className="font-semibold">talked</span>.{" "}
            2026 is the year AI{" "}
            <span className="gradient-text font-bold text-2xl">does things.</span>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
