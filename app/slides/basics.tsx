"use client";

import { motion } from "framer-motion";
import {
  BigTitle,
  FloatingBlobs,
  Item,
  Kicker,
  SlideFrame,
  Stagger,
} from "./_frame";

export function SlideWhatIsAI() {
  return (
    <SlideFrame kicker="Chapter 1">
      <FloatingBlobs />
      <div className="relative z-10 w-full max-w-6xl text-center">
        <Kicker>Chapter 1 of 6</Kicker>
        <h2 className="text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.95] tracking-tight">
          So... what <em className="not-italic gradient-text">is</em> AI,
          really?
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-xl text-white/60"
        >
          The short answer: software that learns from examples,
          <br />
          instead of being told exactly what to do.
        </motion.p>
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
          Narrow AI <span className="text-white/30">vs</span>{" "}
          <span className="gradient-text">General AI</span>
        </BigTitle>

        <Stagger delay={0.3}>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Item>
              <div className="h-full rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-transparent p-8">
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-blue-300">
                  Narrow AI · what exists today
                </div>
                <div className="text-4xl font-bold">One job. Done well.</div>
                <p className="mt-4 text-lg text-white/70">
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
                      className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-100"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </Item>

            <Item>
              <div className="h-full rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-transparent p-8">
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-purple-300">
                  General AI · the holy grail
                </div>
                <div className="text-4xl font-bold">
                  Any job. Like a human.
                </div>
                <p className="mt-4 text-lg text-white/70">
                  A single system that can reason, learn, and adapt across{" "}
                  <em>any</em> task — science, art, strategy. Doesn't exist yet.
                </p>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
                  <span className="text-purple-300">Status:</span> still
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
          className="mt-10 text-center text-lg text-white/50"
        >
          Everything we'll talk about today is{" "}
          <span className="text-white/90">Narrow AI</span> — but very, very good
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
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1]">
          It's basically{" "}
          <span className="gradient-text">autocomplete</span>
          <br />
          on steroids.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 rounded-3xl border border-white/10 bg-black/40 p-8 font-mono text-2xl"
        >
          <div className="text-white/40">Prompt:</div>
          <div className="mt-2">The Indian Navy's motto is...</div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-4 text-white/40"
          >
            AI predicts the next most likely word →
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "auto" }}
            transition={{ delay: 2, duration: 2, ease: "easeOut" }}
            className="mt-2 overflow-hidden whitespace-nowrap border-r-2 border-blue-400"
          >
            <span className="gradient-text font-semibold">
              "Shaṁ No Varuṇaḥ" — May the Lord of the Oceans be auspicious unto us.
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2 }}
          className="mt-10 grid grid-cols-1 gap-4 text-white/70 md:grid-cols-3"
        >
          <Fact
            n="1"
            title="It read the internet"
            desc="Trained on billions of pages of human-written text."
          />
          <Fact
            n="2"
            title="It finds patterns"
            desc="Not facts. Patterns of which words tend to follow which."
          />
          <Fact
            n="3"
            title="It predicts, word by word"
            desc="One token at a time — until the answer feels complete."
          />
        </motion.div>
      </div>
    </SlideFrame>
  );
}

function Fact({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="gradient-text font-mono text-2xl font-bold">{n}</div>
      <div className="mt-1 text-lg font-semibold text-white">{title}</div>
      <div className="mt-1 text-sm text-white/60">{desc}</div>
    </div>
  );
}

export function SlideIndiaInAI() {
  const items = [
    {
      title: "IIT Madras",
      desc: "Home to AI4Bharat — the lab building open AI for 22 Indian languages.",
      emoji: "🏛️",
    },
    {
      title: "ISRO",
      desc: "Uses AI for satellite imagery, crop prediction, and mission planning.",
      emoji: "🛰️",
    },
    {
      title: "DRDO",
      desc: "AI-enabled drones, autonomous surveillance, and mission software.",
      emoji: "⚓",
    },
    {
      title: "BHASHINI",
      desc: "Govt. of India's AI-powered translation platform for every Indian language.",
      emoji: "🇮🇳",
    },
  ];

  return (
    <SlideFrame kicker="India in AI">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>this isn't just happening in Silicon Valley</Kicker>
        <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.95]">
          India is building{" "}
          <span className="gradient-text-india">world-class AI</span> too.
        </h2>

        <Stagger delay={0.4}>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <Item key={it.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/25">
                  <div className="text-5xl">{it.emoji}</div>
                  <div className="mt-4 text-2xl font-bold">{it.title}</div>
                  <div className="mt-2 text-sm text-white/60">{it.desc}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-lg text-amber-100"
        >
          <span className="font-semibold">For NCC cadets →</span> India's
          defence forces are rapidly integrating AI. Whatever service you go
          into, you <em>will</em> work with it.
        </motion.div>
      </div>
    </SlideFrame>
  );
}
