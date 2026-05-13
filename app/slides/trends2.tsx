"use client";

import { motion } from "framer-motion";
import { ImagePlaceholder, Item, Kicker, SlideFrame, Stagger } from "./_frame";

export function SlideDefence() {
  const items = [
    { t: "Autonomous drone swarms", d: "Dozens of drones coordinating in real time — surveillance and strike.", emoji: "🛩️" },
    { t: "Undersea surveillance", d: "AI-powered sonar detects submarines across vast ocean sectors.", emoji: "🌊" },
    { t: "Predictive logistics", d: "AI forecasts fuel, spares, and maintenance needs before deployment.", emoji: "⚙️" },
    { t: "Cyber defence", d: "AI spots intrusions in milliseconds — faster than any analyst.", emoji: "🛡️" },
    { t: "Decision support", d: "AI-fused data from satellites, radars, and intel for commanders.", emoji: "🧭" },
    { t: "Training simulations", d: "Generative AI builds realistic scenarios for cadets to train against.", emoji: "🎯" },
  ];

  return (
    <SlideFrame kicker="Trend 03">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">03</div>
          <div className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amber-700">
            AI in Defence & Security
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[0.95] text-slate-900">
          The{" "}
          <span className="gradient-text-india">next battlefield</span>
          {" "}is already here.
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <Item key={it.t}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-md">
                  <div className="text-3xl">{it.emoji}</div>
                  <div className="mt-3 text-lg font-semibold text-slate-800">{it.t}</div>
                  <div className="mt-1 text-sm text-slate-500">{it.d}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>
      </div>
    </SlideFrame>
  );
}

export function SlideDefenceVisual() {
  return (
    <SlideFrame kicker="Trend 03 · Indian Context">
      <div className="relative z-10 w-full max-w-7xl">
        <Kicker>Indian Armed Forces + AI</Kicker>
        <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.95] text-slate-900">
          Already <span className="gradient-text-india">in deployment.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <ImagePlaceholder label="Indian Navy vessel with AI-powered systems" className="h-48" />
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-800">Indian Navy — AISDC</div>
                <div className="text-sm text-slate-600">
                  AI & Robotics Technology Park at INS Valsura. The Navy has 
                  commissioned AI-driven maritime surveillance.
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-800">DRDO — Autonomous Systems</div>
                <div className="text-sm text-slate-600">
                  Rustom-2 drone, AURA stealth UCAV — all using onboard AI 
                  for autonomous navigation and targeting.
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex-1 rounded-2xl border-2 border-amber-200 bg-amber-50 p-6">
              <div className="text-xs uppercase tracking-widest text-amber-600">Why this matters to you</div>
              <div className="mt-4 space-y-3 text-lg text-slate-700">
                <div>🎖️ <span className="font-semibold">Officers of 2030-2035</span> will command AI-first systems</div>
                <div>📡 Every ship, sub, and aircraft will have AI co-pilots</div>
                <div>🧑‍💻 Technical cadets who understand AI = faster promotions</div>
                <div>⚔️ AI-illiterate commanders will be at a strategic disadvantage</div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-lg font-semibold text-green-800"
            >
              The cadets in this room will command these systems.
            </motion.div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function SlideEverydayIndia() {
  const stories = [
    {
      label: "UPI",
      title: "13 billion txns/month",
      body: "AI flags fraud in milliseconds — protecting your ₹10 chai payment equally.",
      color: "border-green-200 bg-green-50",
      tc: "text-green-700",
    },
    {
      label: "Farming",
      title: "Satellites advising farmers",
      body: "AI-read satellite imagery tells a farmer exactly when to irrigate. Yields up ~20%.",
      color: "border-amber-200 bg-amber-50",
      tc: "text-amber-700",
    },
    {
      label: "Healthcare",
      title: "Diagnosing TB from a cough",
      body: "AI apps on a basic phone screen for TB, retinal disease, and cancer — in villages without doctors.",
      color: "border-red-200 bg-red-50",
      tc: "text-red-700",
    },
    {
      label: "Languages",
      title: "AI speaks Malayalam",
      body: "BHASHINI + AI4Bharat let anyone interact with govt. services in their mother tongue.",
      color: "border-blue-200 bg-blue-50",
      tc: "text-blue-700",
    },
  ];

  return (
    <SlideFrame kicker="Trend 04">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">04</div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
            AI in Everyday India
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[0.95] text-slate-900">
          Silent. <span className="gradient-text">Everywhere.</span>
        </h2>

        <Stagger delay={0.3}>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {stories.map((s) => (
              <Item key={s.label}>
                <div className={`h-full rounded-2xl border ${s.color} p-6`}>
                  <div className={`text-xs uppercase tracking-[0.3em] ${s.tc}`}>
                    {s.label}
                  </div>
                  <div className="mt-3 text-2xl font-bold text-slate-800">{s.title}</div>
                  <div className="mt-2 text-slate-600">{s.body}</div>
                </div>
              </Item>
            ))}
          </div>
        </Stagger>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-lg text-slate-500"
        >
          AI isn't coming to India. <span className="font-semibold text-slate-800">It's already here. You use it every day.</span>
        </motion.p>
      </div>
    </SlideFrame>
  );
}

export function SlideEdgeAI() {
  return (
    <SlideFrame kicker="Trend 05">
      <div className="relative z-10 w-full max-w-7xl">
        <div className="flex items-center gap-4">
          <div className="gradient-text font-mono text-6xl font-bold">05</div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
            Edge AI
          </div>
        </div>
        <h2 className="mt-4 text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[0.95] text-slate-900">
          AI that runs{" "}
          <span className="gradient-text">without internet.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Stagger delay={0.3}>
            <Item>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  Cloud AI ☁️
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-800">
                  Big. Powerful. Online-only.
                </div>
                <div className="mt-3 text-slate-600">
                  ChatGPT talks to servers in the US. Latency. Cost. Data leaves India.
                </div>
              </div>
            </Item>
            <Item>
              <div className="mt-4 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6">
                <div className="text-xs uppercase tracking-[0.25em] text-blue-600">
                  Edge AI 📱
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-800">
                  On your phone. On a drone. On a submarine.
                </div>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <div>→ Phones run Gemini Nano on-device, no signal needed</div>
                  <div>→ Drones detect targets without comms</div>
                  <div>→ Tractors identify crop pests offline, in the field</div>
                  <div>→ Cars make split-second decisions locally</div>
                </div>
              </div>
            </Item>
          </Stagger>

          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-8">
            <div className="text-xs uppercase tracking-[0.25em] text-amber-600">
              Why it matters for defence
            </div>
            <ul className="mt-5 space-y-4 text-slate-700">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" />
                <div>
                  <span className="font-semibold">Field deployments:</span>{" "}
                  troops in remote terrain get AI without bandwidth.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" />
                <div>
                  <span className="font-semibold">Data sovereignty:</span>{" "}
                  sensitive data never leaves Indian soil.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" />
                <div>
                  <span className="font-semibold">Speed:</span> decisions in
                  milliseconds — critical for autonomous systems.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" />
                <div>
                  <span className="font-semibold">Privacy:</span> voice, face,
                  location stay on <em>your</em> device.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
