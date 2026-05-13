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
} from "./_frame";

export function SlideWhatIsAI() {
  return (
    <SlideFrame kicker="Chapter 1">
      <FloatingOrbs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>Chapter 1 of 6</Kicker>
        <h2 className="text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.95] tracking-tight text-slate-900">
          So... what <em className="not-italic gradient-text">is</em> AI?
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mx-auto mt-10 max-w-3xl text-2xl text-slate-600"
        >
          Software that <span className="font-semibold text-slate-800">learns from examples</span>,
          instead of being told exactly what to do.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left">
            <div className="text-sm uppercase tracking-wider text-slate-400">Traditional Programming</div>
            <div className="mt-3 text-lg text-slate-700">
              Human writes <span className="font-mono font-bold text-purple-600">rules</span> → computer follows them
            </div>
            <div className="mt-2 font-mono text-sm text-slate-500">
              IF temperature &gt; 30 THEN "hot"
            </div>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 text-left">
            <div className="text-sm uppercase tracking-wider text-blue-500">Machine Learning (AI)</div>
            <div className="mt-3 text-lg text-slate-700">
              Human gives <span className="font-mono font-bold text-blue-600">examples</span> → computer finds patterns
            </div>
            <div className="mt-2 font-mono text-sm text-slate-500">
              1000 photos of cats → AI learns "cat"
            </div>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideNarrowVsGeneral() {
  return (
    <SlideFrame kicker="What is AI">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>two flavours</Kicker>
        <BigTitle>
          Narrow AI <span className="text-slate-300">vs</span>{" "}
          <span className="gradient-text">General AI</span>
        </BigTitle>

        <Stagger delay={0.3}>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Item>
              <div className="h-full rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-8">
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-blue-600">
                  Narrow AI · what exists today
                </div>
                <div className="text-4xl font-bold text-slate-900">One job. Done well.</div>
                <p className="mt-4 text-lg text-slate-600">
                  ChatGPT writes. Google Translate translates. Tesla's autopilot
                  drives. Each is brilliant at <em>one</em> thing.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Siri",
                    "Google Maps",
                    "Spotify recs",
                    "Face unlock",
                    "Spam filter",
                  ].map((x) => (
                    <span
                      key={x}
                      className="rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-sm text-blue-700"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </Item>

            <Item>
              <div className="h-full rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-8">
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-purple-600">
                  General AI · the holy grail
                </div>
                <div className="text-4xl font-bold text-slate-900">
                  Any job. Like a human.
                </div>
                <p className="mt-4 text-lg text-slate-600">
                  A single system that can reason, learn, and adapt across{" "}
                  <em>any</em> task — science, art, strategy.
                </p>
                <div className="mt-6 rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm text-purple-700">
                  <span className="font-semibold">Status:</span> still
                  science fiction — but closer than it was 5 years ago.
                </div>
              </div>
            </Item>
          </div>
        </Stagger>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-center text-lg text-slate-500"
        >
          Everything we'll talk about today is{" "}
          <span className="font-semibold text-slate-800">Narrow AI</span> — but very, very good
          Narrow AI.
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlideLLMAnalogy() {
  return (
    <SlideFrame kicker="How LLMs work">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>The ChatGPT magic trick</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] text-slate-900">
          It's basically{" "}
          <span className="gradient-text">autocomplete</span>
          <br />
          on steroids.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 font-mono text-xl"
        >
          <div className="text-slate-400">Prompt:</div>
          <div className="mt-2 text-slate-800">The Indian Navy's motto is...</div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-4 text-slate-400"
          >
            AI predicts the next most likely word →
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "auto" }}
            transition={{ delay: 2, duration: 2, ease: "easeOut" }}
            className="mt-2 overflow-hidden whitespace-nowrap border-r-2 border-blue-500"
          >
            <span className="gradient-text text-2xl font-semibold">
              "Shaṁ No Varuṇaḥ" — May the Lord of the Oceans be auspicious unto us.
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2 }}
          className="mt-10 text-center text-lg text-slate-500"
        >
          It doesn't "know" anything. It predicts what comes next based on patterns in billions of pages.
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideLLMDiagram() {
  const steps = [
    { n: "1", title: "Training", desc: "Read billions of pages of human-written text from the internet", icon: "📚" },
    { n: "2", title: "Pattern Learning", desc: "Find statistical patterns — which words tend to follow which, in which context", icon: "🧩" },
    { n: "3", title: "Prompt → Prediction", desc: "Given your input, predict the next most likely token, one at a time", icon: "✨" },
    { n: "4", title: "Output", desc: "Chain of predictions becomes a coherent sentence, essay, poem, or code", icon: "📝" },
  ];

  return (
    <SlideFrame kicker="Under the hood">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>the 4-step pipeline</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] text-slate-900">
          How an LLM <span className="gradient-text">actually works.</span>
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
            {steps.map((s, i) => (
              <Item key={s.n}>
                <div className="relative h-full rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  {i < 3 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-2xl text-blue-400 md:block">
                      →
                    </div>
                  )}
                  <div className="text-4xl">{s.icon}</div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="gradient-text font-mono text-xl font-bold">
                      {s.n}
                    </span>
                    <span className="text-lg font-semibold text-slate-800">
                      {s.title}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-slate-600">{s.desc}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">1.5 trillion</div>
            <div className="mt-1 text-sm text-slate-600">words in training data</div>
          </div>
          <div className="rounded-xl border border-purple-200 bg-purple-50 p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">175 billion</div>
            <div className="mt-1 text-sm text-slate-600">parameters (GPT-4 class)</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
            <div className="text-3xl font-bold text-amber-600">~$100M+</div>
            <div className="mt-1 text-sm text-slate-600">cost to train one model</div>
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideTokens() {
  return (
    <SlideFrame kicker="LLMs deeper">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>building blocks</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          AI doesn't read <span className="gradient-text">words.</span>
          <br />
          It reads <span className="gradient-text">tokens.</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6"
        >
          <div className="text-sm uppercase tracking-widest text-slate-400">Example</div>
          <div className="mt-3 flex flex-wrap gap-1 text-2xl">
            {["The", " Indian", " Navy", "'s", " motto", " is", " Sha", "ṁ", " No", " Var", "uṇ", "aḥ"].map((tok, i) => (
              <span
                key={i}
                className="rounded-md border border-blue-200 bg-blue-50 px-2 py-1 font-mono text-blue-800"
              >
                {tok}
              </span>
            ))}
          </div>
          <div className="mt-3 text-sm text-slate-500">
            12 tokens. One word can be multiple tokens. Rare words get split into pieces.
          </div>
        </motion.div>

        <Stagger delay={0.5}>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Item>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-3xl">📏</div>
                <div className="mt-2 text-xl font-bold text-slate-800">Context Window</div>
                <div className="mt-1 text-sm text-slate-600">
                  How many tokens the AI can "see" at once. GPT-4: ~128K tokens (≈ a 300-page book). Claude: 200K tokens.
                </div>
              </div>
            </Item>
            <Item>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-3xl">💰</div>
                <div className="mt-2 text-xl font-bold text-slate-800">Cost</div>
                <div className="mt-1 text-sm text-slate-600">
                  AI companies charge per token. More tokens = more expensive. That's why free tiers have limits.
                </div>
              </div>
            </Item>
            <Item>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-3xl">🧠</div>
                <div className="mt-2 text-xl font-bold text-slate-800">Memory</div>
                <div className="mt-1 text-sm text-slate-600">
                  AI has NO memory between conversations. Each chat starts fresh. The context window IS its "memory."
                </div>
              </div>
            </Item>
          </div>
        </Stagger>
      </div>
    </SlideFrame>
  );
}

export function SlideHallucinations() {
  return (
    <SlideFrame kicker="LLMs — the catch">
      <div className="relative z-10 w-full max-w-6xl">
        <Kicker>the biggest flaw</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] text-slate-900">
          AI doesn't <span className="gradient-text">know</span> things.
          <br />
          It <span className="gradient-text">predicts</span> things.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-6">
            <div className="text-xs uppercase tracking-widest text-red-600">⚠️ Hallucination</div>
            <div className="mt-3 text-lg text-slate-800">
              "The Indian Navy was founded in <span className="font-bold text-red-600">1612</span> by the East India Company..."
            </div>
            <div className="mt-3 text-sm text-slate-600">
              Sounds confident. Sounds plausible. But the AI just predicted which words "sound right" — it might be wrong. The Indian Navy's founding is actually traced to 1612 (Maratha Navy) or 1934 (Royal Indian Navy) depending on interpretation.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="text-xs uppercase tracking-widest text-slate-500">Why does this happen?</div>
            <div className="mt-3 space-y-3 text-slate-700">
              <div className="flex gap-3">
                <span className="font-bold text-blue-600">1.</span>
                <span>AI predicts <em>likely</em> text, not <em>true</em> text</span>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-blue-600">2.</span>
                <span>It has no fact-checking mechanism</span>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-blue-600">3.</span>
                <span>It will never say "I don't know" unless you ask it to</span>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-blue-600">4.</span>
                <span>Confidence ≠ correctness</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center text-lg text-amber-900"
        >
          <span className="font-bold">Golden rule:</span> AI is a brilliant <em>first draft</em> machine.
          Always verify facts. Never trust it blindly — especially for exams, military info, or medical advice.
        </motion.div>
      </div>
    </SlideFrame>
  );
}

export function SlideIndiaInAI() {
  const items = [
    {
      title: "IIT Madras",
      desc: "Home to AI4Bharat — building open AI for 22 Indian languages.",
      emoji: "🏛️",
    },
    {
      title: "ISRO",
      desc: "AI for satellite imagery, crop prediction, and mission planning.",
      emoji: "🛰️",
    },
    {
      title: "DRDO",
      desc: "AI-enabled drones, autonomous surveillance, and mission software.",
      emoji: "⚓",
    },
    {
      title: "BHASHINI",
      desc: "Govt. of India's AI translation platform for every Indian language.",
      emoji: "🇮🇳",
    },
  ];

  return (
    <SlideFrame kicker="India in AI">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>this isn't just Silicon Valley</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95] text-slate-900">
          India is building{" "}
          <span className="gradient-text-india">world-class AI</span> too.
        </h2>

        <Stagger delay={0.4}>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <Item key={it.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg hover:border-blue-300">
                  <div className="text-5xl">{it.emoji}</div>
                  <div className="mt-4 text-2xl font-bold text-slate-800">{it.title}</div>
                  <div className="mt-2 text-sm text-slate-600">{it.desc}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-lg text-amber-900"
        >
          <span className="font-semibold">For NCC cadets →</span> India's
          defence forces are rapidly integrating AI. Whatever service you join,
          you <em>will</em> work with it.
        </motion.div>
      </div>
    </SlideFrame>
  );
}
