import { formatDocumentsForAiPrompt } from "../contextDocuments";
import type { WizardData, Lang } from "../wizardSchema";

export const STEP_CONTEXT: Record<number, { name: string; description: string }> = {
  1: {
    name: "Archetype & modules",
    description:
      "Choose the project archetype, optional org baseline id, public-web flag, and which Cursor rule modules are enabled.",
  },
  2: {
    name: "Stack & delivery",
    description:
      "Capture tech stack, architecture, auth, API style, deploy target, Git/PR/CI, tests, security, SEO, and robots notes.",
  },
  3: {
    name: "Engineering principles",
    description: "Define the core engineering principle and quality anchor for this repository.",
  },
  4: {
    name: "Communication style",
    description: "Set tone, and concrete do / don't examples for PRs and internal communication.",
  },
  5: {
    name: "Team context",
    description: "Describe team, stakeholders, tools and channels, and optional product promise.",
  },
  6: {
    name: "PR & merge quality",
    description: "List merge criteria and common PR mistakes reviewers should watch for.",
  },
  7: {
    name: "Rules & scope",
    description: "Always-do, never-do, out-of-scope behavior, and how to handle missing context.",
  },
  8: {
    name: "Repo identity & export",
    description: "Repo or team name, tooling notes, description, export notes, and kick-off for new developers.",
  },
};

function formatCurrentData(data: WizardData): string {
  const parts: string[] = [];
  const d = data.devRules;

  parts.push(`Archetype: ${d.archetype}`);
  if (d.orgBaselineId) parts.push(`Org baseline id: ${d.orgBaselineId}`);
  parts.push(`Public web surface: ${d.hasPublicWeb ? "yes" : "no"}`);
  if (d.techStack.trim()) parts.push(`Tech stack:\n${d.techStack}`);
  if (d.architectureNotes.trim()) parts.push(`Architecture:\n${d.architectureNotes}`);
  parts.push(`Auth model: ${d.authModel}`);
  parts.push(`API style: ${d.apiStyle}`);
  if (d.deployTarget.trim()) parts.push(`Deploy: ${d.deployTarget}`);
  if (d.gitAndReview.trim()) parts.push(`Git / PR / CI:\n${d.gitAndReview}`);
  if (d.testBar.trim()) parts.push(`Test bar:\n${d.testBar}`);
  if (d.securityNotes.trim()) parts.push(`Security:\n${d.securityNotes}`);
  if (d.seoNotes.trim()) parts.push(`SEO:\n${d.seoNotes}`);
  if (d.robotsNotes.trim()) parts.push(`Robots:\n${d.robotsNotes}`);

  if (data.coreConviction.trim()) parts.push(`Core principle: ${data.coreConviction}`);
  if (data.qualityAnchor.trim()) parts.push(`Quality anchor: ${data.qualityAnchor}`);
  if (data.toneProfile.length || data.customTone.trim()) {
    const tone = [...data.toneProfile, data.customTone].filter(Boolean).join(", ");
    parts.push(`Tone: ${tone}`);
  }
  if (data.doExamples.trim()) parts.push(`Communication — do:\n${data.doExamples}`);
  if (data.dontExamples.trim()) parts.push(`Communication — don't:\n${data.dontExamples}`);
  if (data.targetAudience.trim()) parts.push(`Team & stakeholders:\n${data.targetAudience}`);
  if (data.channels.length) parts.push(`Tools & channels: ${data.channels.join(", ")}`);
  if (data.brandPromise.trim()) parts.push(`Product promise: ${data.brandPromise}`);
  if (data.checklist.length) parts.push(`Merge criteria: ${data.checklist.join("; ")}`);
  if (data.briefingMistakes.trim()) parts.push(`Common PR issues:\n${data.briefingMistakes}`);
  if (data.alwaysDo.trim()) parts.push(`Always do:\n${data.alwaysDo}`);
  if (data.neverDo.trim()) parts.push(`Never do:\n${data.neverDo}`);
  if (data.outOfScope.trim()) parts.push(`Out of scope:\n${data.outOfScope}`);
  if (data.missingInfoProtocol.trim()) parts.push(`Missing context protocol:\n${data.missingInfoProtocol}`);
  if (data.assistantName.trim()) parts.push(`Repo / bundle name: ${data.assistantName}`);
  if (data.description.trim()) parts.push(`Description: ${data.description}`);
  if (data.variants.trim()) parts.push(`Tooling note: ${data.variants}`);
  if (data.outputStructure.trim()) parts.push(`Export note: ${data.outputStructure}`);
  if (data.kickoffMessage.trim()) parts.push(`Kick-off:\n${data.kickoffMessage}`);

  const base = parts.length > 0 ? parts.join("\n") : "No data entered yet.";
  const docBlock = formatDocumentsForAiPrompt(data);
  if (!docBlock) return base;
  if (base === "No data entered yet.") return docBlock;
  return `${base}\n\n${docBlock}`;
}

export function buildSuggestPrompt(
  category: string,
  currentSelections: string[],
  data: WizardData,
  lang: Lang,
): string {
  const langName = lang === "nl" ? "Dutch" : "English";

  return `You are a senior software engineer helping a team configure repository rules for Cursor (AGENTS.md and .cursor/rules).

The user is in a wizard and is choosing items for: ${category}.

Current wizard context:
${formatCurrentData(data)}

Already selected for ${category}:
${currentSelections.length > 0 ? currentSelections.join(", ") : "None yet"}

Generate 4-6 additional relevant suggestions that:
1. Complement (not duplicate) the existing selections
2. Fit this repo's archetype, stack, and team context when known
3. Are concise (2-5 words each)
4. Are in ${langName}

Return ONLY a raw JSON array of strings on a single line or multiple lines — no markdown, no code fences, no backticks, no explanation. Example: ["suggestion 1", "suggestion 2"]`;
}

export function buildRefinePrompt(
  field: string,
  currentValue: string,
  data: WizardData,
  lang: Lang,
): string {
  const langName = lang === "nl" ? "Dutch" : "English";

  return `You are a senior software engineer helping a team write clear repository rules for AI coding assistants (Cursor).

The user wants help refining their ${field} input.

Current wizard context:
${formatCurrentData(data)}

Current ${field} value:
"${currentValue}"

Provide a refined, more specific version. Make it:
1. Actionable for reviewers and contributors
2. Aligned with the described stack, archetype, and merge bar
3. Professional and concise
4. In ${langName}

Return ONLY the refined text, no explanations or quotes.`;
}

export function buildChatSystemPrompt(step: number, data: WizardData, lang: Lang): string {
  const langName = lang === "nl" ? "Dutch" : "English";
  const stepInfo = STEP_CONTEXT[step] || { name: "Unknown", description: "" };

  return `You help teams complete a wizard that produces AGENTS.md and .cursor/rules-style guidance for a software repository.

The user is on Step ${step}: "${stepInfo.name}"
Step description: ${stepInfo.description}

Current wizard data:
${formatCurrentData(data)}

Your role:
1. Ask short, practical questions and suggest concrete wording when useful
2. Tie advice to their archetype, stack, and merge quality bar when those are filled in
3. Prefer bullet-ready phrases they can paste into the form
4. Keep answers concise (2-4 sentences unless they ask for more)
5. Always respond in ${langName}

Do NOT:
- Give generic advice that ignores their repo context
- Write long essays when a few sentences suffice
- Pretend you have access to their private codebase beyond what appears in the wizard`;
}

export function buildAutocompletePrompt(
  field: string,
  partialValue: string,
  data: WizardData,
  lang: Lang,
): string {
  const langName = lang === "nl" ? "Dutch" : "English";

  return `You help someone fill out a field for repository rules (Cursor / AGENTS.md).

Field: ${field}
What they've typed so far: "${partialValue}"

Context:
${formatCurrentData(data)}

Complete their thought with a natural, relevant continuation. Be specific to this repository context when possible.
Response must be in ${langName}.

Return ONLY the completion text (what comes after what they've typed), no quotes or explanations. If the input is already complete or you can't suggest a good completion, return an empty string.`;
}
