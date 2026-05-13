"use client";

import { motion } from "framer-motion";
import { FloatingOrbs, Item, Kicker, SlideFrame, Stagger } from "./_frame";

export function SlidePromptingIntro() {
  return (
    <SlideFrame kicker="Chapter 3">
      <FloatingOrbs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>Chapter 3 · Prompt Engineering</Kicker>
        <h2 className="text-[clamp(3rem,9vw,8rem)] font-bold leading-[0.9] text-slate-900">
          The AI is only as
          <br />
          <span className="gradient-text">good as your prompt.</span>
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-10 max-w-3xl text-xl text-slate-600"
        >
          Prompt engineering is the skill of writing instructions that get the best
          possible output from an AI. Think of it as learning to{" "}
          <span className="font-semibold text-slate-800">ask the right questions.</span>
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlidePromptBasics() {
  return (
    <SlideFrame kicker="Prompting 101">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>bad prompt vs good prompt</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          The difference is <span className="gradient-text">night and day.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-red-600">
                <span>❌</span> Bad prompt
              </div>
              <div className="mt-4 rounded-xl bg-white p-4 font-mono text-lg text-slate-700 shadow-sm">
                "Tell me about AI"
              </div>
              <div className="mt-4 text-sm text-slate-500">
                → Too vague. AI will give you a generic Wikipedia-style overview. Not useful.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-green-600">
                <span>✅</span> Good prompt
              </div>
              <div className="mt-4 rounded-xl bg-white p-4 font-mono text-lg text-slate-700 shadow-sm">
                "Explain how AI is used in the Indian Navy for maritime surveillance. Use simple language a 15-year-old would understand. Give 3 specific examples."
              </div>
              <div className="mt-4 text-sm text-slate-500">
                → Specific topic, defined audience, clear format. The AI knows exactly what you want.
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center text-xl text-slate-600"
        >
          Same AI. Same model. <span className="font-bold text-slate-800">Wildly different results.</span>
          <br />
          The only difference? How you asked.
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlidePromptFormula() {
  return (
    <SlideFrame kicker="The Formula">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>memorize this</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          The <span className="gradient-text">CRISPE</span> framework
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                letter: "C",
                word: "Context",
                desc: "Give background. \"I'm a 15-year-old NCC cadet studying for my exams...\"",
                color: "border-blue-200 bg-blue-50 text-blue-700",
              },
              {
                letter: "R",
                word: "Role",
                desc: "Tell AI who to be. \"Act as a friendly physics teacher...\"",
                color: "border-purple-200 bg-purple-50 text-purple-700",
              },
              {
                letter: "I",
                word: "Instructions",
                desc: "What exactly to do. \"Explain Newton's 3 laws in simple words.\"",
                color: "border-green-200 bg-green-50 text-green-700",
              },
              {
                letter: "S",
                word: "Specifics",
                desc: "Add constraints. \"Use examples from daily life. Max 200 words.\"",
                color: "border-amber-200 bg-amber-50 text-amber-700",
              },
              {
                letter: "P",
                word: "Persona / tone",
                desc: "How should it sound? \"Use a casual, fun tone like talking to a friend.\"",
                color: "border-pink-200 bg-pink-50 text-pink-700",
              },
              {
                letter: "E",
                word: "Examples",
                desc: "Show what you want. \"Here's the format I want: [example]\"",
                color: "border-teal-200 bg-teal-50 text-teal-700",
              },
            ].map((item) => (
              <Item key={item.letter}>
                <div className={`h-full rounded-2xl border ${item.color} p-5`}>
                  <div className="flex items-baseline gap-3">
                    <span className="gradient-text text-4xl font-bold">{item.letter}</span>
                    <span className="text-xl font-semibold text-slate-800">{item.word}</span>
                  </div>
                  <div className="mt-3 text-sm text-slate-600">{item.desc}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center text-lg text-slate-500"
        >
          You don't need all 6 every time. But{" "}
          <span className="font-semibold text-slate-800">Context + Instructions + Specifics</span>{" "}
          will 10x your results immediately.
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlidePromptExamples() {
  const examples = [
    {
      use: "Study help",
      prompt:
        "I'm in Class 9. Explain photosynthesis like I'm 5, then like I'm in college. Make it fun with analogies.",
      tag: "School",
    },
    {
      use: "NCC exam prep",
      prompt:
        "Act as an NCC exam tutor. Quiz me on naval terminology — ask 5 questions one at a time. Wait for my answer before revealing the correct one.",
      tag: "NCC",
    },
    {
      use: "Creative writing",
      prompt:
        "Write a short poem (8 lines) about the Arabian Sea at dawn, seen from a warship. Use imagery of light and duty.",
      tag: "Creative",
    },
    {
      use: "Learning to code",
      prompt:
        "Teach me Python basics as if I've never coded before. Start with 'Hello World', then build up to a simple calculator. Explain each line.",
      tag: "Coding",
    },
  ];

  return (
    <SlideFrame kicker="Examples">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>prompts you can try tonight</Kicker>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[0.95] text-slate-900">
          Real prompts for <span className="gradient-text">your life.</span>
        </h2>

        <Stagger delay={0.2}>
          <div className="mt-8 space-y-4">
            {examples.map((ex) => (
              <Item key={ex.use}>
                <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:flex-row md:items-center">
                  <div className="flex-shrink-0">
                    <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase text-blue-700">
                      {ex.tag}
                    </span>
                    <div className="mt-2 text-lg font-bold text-slate-800">{ex.use}</div>
                  </div>
                  <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 font-mono text-sm text-slate-700 shadow-sm">
                    "{ex.prompt}"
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

export function SlidePromptTips() {
  const tips = [
    { t: "Be specific", d: "\"Explain X in 100 words\" beats \"Tell me about X\"", icon: "🎯" },
    { t: "Give context", d: "Tell it who you are and why you need this", icon: "🧩" },
    { t: "Iterate", d: "First answer not great? Say \"make it simpler\" or \"more detail on point 2\"", icon: "🔁" },
    { t: "Ask for formats", d: "\"Give me a table\" / \"bullet points\" / \"step by step\"", icon: "📐" },
    { t: "Tell it what NOT to do", d: "\"Don't use jargon\" / \"No longer than 200 words\"", icon: "🚫" },
    { t: "Multi-shot: give examples", d: "\"Here's what I want it to look like: [paste example]\"", icon: "📎" },
  ];

  return (
    <SlideFrame kicker="Tips">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>6 instant upgrades</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          Level up your prompts <span className="gradient-text">right now.</span>
        </h2>

        <Stagger delay={0.2}>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip) => (
              <Item key={tip.t}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:shadow-lg hover:border-blue-200">
                  <div className="text-3xl">{tip.icon}</div>
                  <div className="mt-3 text-xl font-bold text-slate-800">{tip.t}</div>
                  <div className="mt-2 text-sm text-slate-600">{tip.d}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-5 text-center text-lg text-green-800"
        >
          💡 <span className="font-semibold">Pro tip:</span> Prompt engineering is the fastest, most valuable AI skill you can learn — and it requires zero coding.
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlidePromptIteration() {
  const steps = [
    {
      label: "Attempt 1",
      prompt: "Explain gravity.",
      response: "Gravity is a fundamental force of nature that attracts two bodies...",
      verdict: "Too textbook. Boring.",
      borderColor: "border-red-200 bg-red-50",
      verdictColor: "text-red-600",
    },
    {
      label: "Attempt 2",
      prompt: "Explain gravity to a 14-year-old using a cricket analogy.",
      response: "Imagine you hit a six — the ball goes up, but Earth pulls it back like a giant magnet...",
      verdict: "Better! But still a bit dry.",
      borderColor: "border-amber-200 bg-amber-50",
      verdictColor: "text-amber-600",
    },
    {
      label: "Attempt 3",
      prompt: "Make it funnier and shorter. Add a joke at the end.",
      response: "Earth is basically that friend who won't let you leave the party. You jump, it says 'nope, come back.' Even light can't escape a black hole — the ultimate clingy friend...",
      verdict: "Now we're talking.",
      borderColor: "border-green-200 bg-green-50",
      verdictColor: "text-green-600",
    },
  ];

  return (
    <SlideFrame kicker="Iteration">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>the secret weapon</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          Don't stop at the first answer.{" "}
          <span className="gradient-text">Iterate.</span>
        </h2>

        <div className="mt-8 space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.3 }}
              className={`rounded-2xl border ${step.borderColor} p-5`}
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start">
                <div className="flex-shrink-0">
                  <span className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold uppercase text-slate-600">
                    {step.label}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="font-mono text-sm text-slate-800">
                    <span className="gradient-text font-bold">&gt;</span> {step.prompt}
                  </div>
                  <div className="mt-2 text-sm italic text-slate-500">
                    AI: "{step.response}"
                  </div>
                </div>
                <div className={`flex-shrink-0 text-sm font-semibold ${step.verdictColor}`}>
                  {step.verdict}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center text-lg text-slate-800"
        >
          Each follow-up builds on the previous answer.{" "}
          <span className="font-bold">You don't need to rewrite your whole prompt — just nudge it.</span>
          <br />
          <span className="text-sm text-slate-500 mt-1 inline-block">
            "Make it shorter" · "More examples" · "Simpler language" · "Now do it in Malayalam"
          </span>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
