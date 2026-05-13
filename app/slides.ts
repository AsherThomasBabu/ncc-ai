"use client";

import type { ComponentType } from "react";
import {
  SlideTitle,
  SlideHook,
  SlideAIEvolution,
  SlideAgenda,
} from "./slides/intro";
import {
  SlideWhatIsAI,
  SlideNarrowVsGeneral,
  SlideLLMAnalogy,
  SlideLLMDiagram,
  SlideTokens,
  SlideHallucinations,
  SlideIndiaInAI,
} from "./slides/basics";
import {
  SlideGenAI,
  SlideAgents,
} from "./slides/trends1";
import {
  SlideDefence,
} from "./slides/trends2";
import {
  SlidePromptingIntro,
  SlidePromptBasics,
  SlidePromptFormula,
  SlidePromptExamples,
  SlidePromptTips,
  SlidePromptIteration,
} from "./slides/prompting";
import {
  SlideLiveDemo,
  SlideRisks,
  SlideDeepfakes,
  SlideEthics,
} from "./slides/demo_and_risks";
import {
  SlideAction,
  SlideLearn,
  SlideTakeaway,
  SlideQA,
  SlideThanks,
} from "./slides/closing";

export const slides: { component: ComponentType; label: string }[] = [
  // Opening (4 min)
  { component: SlideTitle, label: "Title" },
  { component: SlideHook, label: "Hook" },
  { component: SlideAIEvolution, label: "AI Evolution" },
  { component: SlideAgenda, label: "Agenda" },

  // What is AI + LLMs deep dive (12 min)
  { component: SlideWhatIsAI, label: "What is AI" },
  { component: SlideNarrowVsGeneral, label: "Narrow vs General" },
  { component: SlideLLMAnalogy, label: "LLMs Analogy" },
  { component: SlideLLMDiagram, label: "LLM Pipeline" },
  { component: SlideTokens, label: "Tokens & Context" },
  { component: SlideHallucinations, label: "Hallucinations" },
  { component: SlideIndiaInAI, label: "India in AI" },

  // 3 Key Trends (8 min)
  { component: SlideGenAI, label: "Generative AI" },
  { component: SlideAgents, label: "AI Agents" },
  { component: SlideDefence, label: "AI in Defence" },

  // Prompt Engineering (11 min)
  { component: SlidePromptingIntro, label: "Prompt Engineering" },
  { component: SlidePromptBasics, label: "Good vs Bad Prompts" },
  { component: SlidePromptFormula, label: "CRISPE Framework" },
  { component: SlidePromptExamples, label: "Prompt Examples" },
  { component: SlidePromptTips, label: "Prompt Tips" },
  { component: SlidePromptIteration, label: "Iteration" },

  // Live Demo (15 min)
  { component: SlideLiveDemo, label: "Live Demo" },

  // Risks & Ethics (6 min)
  { component: SlideRisks, label: "Risks" },
  { component: SlideDeepfakes, label: "Deepfakes & Dangers" },
  { component: SlideEthics, label: "Ethics" },

  // Action + Close (4 min + Q&A)
  { component: SlideAction, label: "What You Can Do" },
  { component: SlideLearn, label: "Resources" },
  { component: SlideTakeaway, label: "Takeaway" },
  { component: SlideQA, label: "Q&A" },
  { component: SlideThanks, label: "Thanks" },
];
