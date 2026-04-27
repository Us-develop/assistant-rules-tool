import { ENGINEERING_BASELINE_V1_MARKDOWN } from "./orgBaselineV1";
import {
  getResolvedModules,
  MODULE_CURSOR_PLACEMENT,
  type CursorFileGroup,
  type RuleModuleId,
  RULE_MODULES,
} from "./ruleModules";
import { tr } from "./translations";
import type { Lang, WizardData } from "./wizardSchema";

export type DevRulesFile = { path: string; content: string };

function modulesInGroup(
  resolved: Record<RuleModuleId, boolean>,
  group: CursorFileGroup,
): RuleModuleId[] {
  return RULE_MODULES.filter(
    (id) => resolved[id] && MODULE_CURSOR_PLACEMENT[id].group === group,
  );
}

function mergeGlobsForGroup(ids: RuleModuleId[]): string | undefined {
  const globs = [
    ...new Set(ids.map((id) => MODULE_CURSOR_PLACEMENT[id].globs).filter(Boolean)),
  ] as string[];
  if (!globs.length) return undefined;
  return globs.join(",");
}

function mdcBlock(frontmatter: string, body: string): string {
  return `${frontmatter}\n\n${body.trim()}\n`;
}

function fm(opts: { description: string; alwaysApply: boolean; globs?: string }): string {
  const lines = ["---", `description: ${opts.description}`, `alwaysApply: ${opts.alwaysApply}`];
  if (opts.globs && !opts.alwaysApply) {
    lines.push(`globs: ${opts.globs}`);
  }
  lines.push("---");
  return lines.join("\n");
}

function authLabel(model: string, lang: Lang): string {
  const k = `dev.auth.${model}` as const;
  const s = tr(k, lang);
  return s === k ? model : s;
}

function apiLabel(style: string, lang: Lang): string {
  const k = `dev.api.${style}` as const;
  const s = tr(k, lang);
  return s === k ? style : s;
}

function buildBaselineMdc(data: WizardData, lang: Lang, ids: RuleModuleId[]): string {
  const d = data.devRules;
  const lines: string[] = [
    `## Org baseline`,
    "",
    tr("dev.cursor.baselinePointer", lang).replace("{id}", d.orgBaselineId),
    "",
    `- ${tr("dev.cursor.baselineShort1", lang)}`,
    `- ${tr("dev.cursor.baselineShort2", lang)}`,
    `- ${tr("dev.cursor.baselineShort3", lang)}`,
    "",
    tr("dev.cursor.fullBaselineInAgents", lang),
  ];
  if (ids.includes("security") && d.securityNotes.trim()) {
    lines.push("", `### ${tr("dev.section.securityNotes", lang)}`, "", d.securityNotes.trim());
  }
  if (ids.includes("secrets_credentials")) {
    lines.push("", `### ${tr("dev.section.secrets", lang)}`, "", tr("dev.secrets.defaults", lang));
  }
  return mdcBlock(
    fm({
      description: "Org-wide baseline — security, secrets, review expectations",
      alwaysApply: true,
    }),
    lines.join("\n"),
  );
}

function buildProjectMdc(data: WizardData, lang: Lang, ids: RuleModuleId[]): string {
  const d = data.devRules;
  const lines: string[] = [`# ${tr("dev.section.project", lang)}`, ""];

  if (ids.includes("tech_stack") && d.techStack.trim()) {
    lines.push(`## ${tr("dev.section.techStack", lang)}`, "", d.techStack.trim(), "");
  }
  if (ids.includes("architecture") && d.architectureNotes.trim()) {
    lines.push(`## ${tr("dev.section.architecture", lang)}`, "", d.architectureNotes.trim(), "");
  }
  if (ids.includes("git_deploy") && d.gitAndReview.trim()) {
    lines.push(`## ${tr("dev.section.gitDeploy", lang)}`, "", d.gitAndReview.trim(), "");
  }
  if (ids.includes("code_review")) {
    lines.push(
      `## ${tr("dev.section.codeReview", lang)}`,
      "",
      tr("dev.codeReview.defaults", lang),
      "",
    );
  }
  if (d.deployTarget.trim()) {
    lines.push(`## ${tr("dev.section.deploy", lang)}`, "", d.deployTarget.trim(), "");
  }
  lines.push(
    `## ${tr("dev.section.auth", lang)}`,
    "",
    authLabel(d.authModel, lang),
    "",
  );
  if (ids.includes("observability")) {
    lines.push(`## ${tr("dev.section.observability", lang)}`, "", tr("dev.observability.defaults", lang), "");
  }

  const globs = mergeGlobsForGroup(ids);
  return mdcBlock(
    fm({
      description: "Project stack, architecture, Git, deploy, observability",
      alwaysApply: false,
      globs,
    }),
    lines.join("\n"),
  );
}

function buildApiMdc(data: WizardData, lang: Lang, ids: RuleModuleId[]): string {
  const d = data.devRules;
  const lines: string[] = [
    `# ${tr("dev.section.api", lang)}`,
    "",
    `**${tr("dev.section.apiStyle", lang)}:** ${apiLabel(d.apiStyle, lang)}`,
    "",
    tr("dev.api.defaults", lang),
    "",
  ];
  const globs = mergeGlobsForGroup(ids);
  return mdcBlock(
    fm({
      description: "API routes, handlers, versioning, errors",
      alwaysApply: false,
      globs,
    }),
    lines.join("\n"),
  );
}

function buildFrontendMdc(data: WizardData, lang: Lang, ids: RuleModuleId[]): string {
  const d = data.devRules;
  const lines: string[] = [`# ${tr("dev.section.frontend", lang)}`, ""];

  if (ids.includes("seo")) {
    lines.push(`## ${tr("dev.section.seo", lang)}`, "", d.seoNotes.trim() || tr("dev.seo.defaults", lang), "");
  }
  if (ids.includes("robots")) {
    lines.push(
      `## ${tr("dev.section.robots", lang)}`,
      "",
      d.robotsNotes.trim() || tr("dev.robots.defaults", lang),
      "",
    );
  }
  if (ids.includes("accessibility")) {
    lines.push(`## ${tr("dev.section.a11y", lang)}`, "", tr("dev.a11y.defaults", lang), "");
  }
  if (ids.includes("responsive")) {
    lines.push(`## ${tr("dev.section.responsive", lang)}`, "", tr("dev.responsive.defaults", lang), "");
  }

  const globs = mergeGlobsForGroup(ids);
  return mdcBlock(
    fm({
      description: "SEO, robots, accessibility, responsive UI",
      alwaysApply: false,
      globs,
    }),
    lines.join("\n"),
  );
}

function buildTestingMdc(data: WizardData, lang: Lang, ids: RuleModuleId[]): string {
  const d = data.devRules;
  const lines: string[] = [
    `# ${tr("dev.section.testing", lang)}`,
    "",
    d.testBar.trim() || tr("dev.testing.defaults", lang),
    "",
  ];
  const globs = mergeGlobsForGroup(ids);
  return mdcBlock(
    fm({
      description: "Tests, CI expectations, flake policy",
      alwaysApply: false,
      globs,
    }),
    lines.join("\n"),
  );
}

/** Single Markdown document for AGENTS.md / Claude / generic assistants. */
export function generateAgentsMd(data: WizardData, lang: Lang): string {
  const resolved = getResolvedModules(data);
  const d = data.devRules;
  const lines: string[] = [];

  const title = data.assistantName.trim() || (lang === "nl" ? "Project" : "Project");
  lines.push(`# ${title}`);
  if (data.description.trim()) lines.push("", data.description.trim());

  lines.push(
    "",
    `## ${tr("dev.agents.meta", lang)}`,
    "",
    `- **${tr("dev.agents.archetype", lang)}:** ${d.archetype}`,
    `- **${tr("dev.agents.baseline", lang)}:** ${d.orgBaselineId}`,
    `- **${tr("dev.agents.publicWeb", lang)}:** ${d.hasPublicWeb ? tr("dev.agents.yes", lang) : tr("dev.agents.no", lang)}`,
    "",
    `### ${tr("dev.agents.enabledModules", lang)}`,
    "",
  );

  for (const id of RULE_MODULES) {
    if (resolved[id]) lines.push(`- \`${id}\``);
  }

  lines.push("", `## ${tr("dev.agents.fullBaseline", lang)}`, "", ENGINEERING_BASELINE_V1_MARKDOWN);

  const baselineIds = modulesInGroup(resolved, "baseline");
  if (baselineIds.length && (d.securityNotes.trim() || baselineIds.includes("secrets_credentials"))) {
    lines.push("", `## ${tr("dev.section.baselineAdditions", lang)}`);
    if (d.securityNotes.trim()) {
      lines.push("", `### ${tr("dev.section.securityNotes", lang)}`, "", d.securityNotes.trim());
    }
    if (baselineIds.includes("secrets_credentials")) {
      lines.push("", `### ${tr("dev.section.secrets", lang)}`, "", tr("dev.secrets.defaults", lang));
    }
  }

  lines.push(
    "",
    `## ${tr("dev.section.techStack", lang)}`,
    "",
    d.techStack.trim() || "—",
    "",
    `## ${tr("dev.section.architecture", lang)}`,
    "",
    d.architectureNotes.trim() || "—",
    "",
    `## ${tr("dev.section.auth", lang)} / ${tr("dev.section.apiStyle", lang)}`,
    "",
    `${authLabel(d.authModel, lang)} · ${apiLabel(d.apiStyle, lang)}`,
    "",
    `## ${tr("dev.section.gitDeploy", lang)}`,
    "",
    d.gitAndReview.trim() || "—",
    "",
    `## ${tr("dev.section.deploy", lang)}`,
    "",
    d.deployTarget.trim() || "—",
    "",
    `## ${tr("dev.section.testing", lang)}`,
    "",
    d.testBar.trim() || "—",
    "",
    `## ${tr("dev.section.seo", lang)}`,
    "",
    d.seoNotes.trim() || "—",
    "",
    `## ${tr("dev.section.robots", lang)}`,
    "",
    d.robotsNotes.trim() || "—",
    "",
  );

  if (data.coreConviction.trim() || data.qualityAnchor.trim()) {
    lines.push(`## ${tr("dev.agents.engineeringPrinciples", lang)}`, "");
    if (data.coreConviction.trim()) lines.push(data.coreConviction.trim(), "");
    if (data.qualityAnchor.trim()) {
      lines.push(`**${tr("dev.agents.qualityAnchor", lang)}:** ${data.qualityAnchor.trim()}`, "");
    }
  }

  if (
    data.toneProfile.length ||
    data.customTone ||
    data.doExamples ||
    data.dontExamples
  ) {
    lines.push(`## ${tr("dev.agents.communication", lang)}`, "");
    const tones = [...data.toneProfile, data.customTone].filter(Boolean);
    if (tones.length) lines.push(tones.join(", "), "");
    if (data.doExamples.trim()) lines.push(`### ${tr("md.do", lang)}`, "", data.doExamples.trim(), "");
    if (data.dontExamples.trim()) lines.push(`### ${tr("md.dont", lang)}`, "", data.dontExamples.trim(), "");
  }

  if (data.targetAudience.trim() || data.channels.length || data.brandPromise.trim()) {
    lines.push(`## ${tr("dev.agents.teamContext", lang)}`, "");
    if (data.targetAudience.trim()) {
      lines.push(`### ${tr("md.audience", lang)}`, "", data.targetAudience.trim(), "");
    }
    if (data.channels.length) {
      lines.push(`### ${tr("md.channels", lang)}`, "", data.channels.join(", "), "");
    }
    if (data.brandPromise.trim()) {
      lines.push(`### ${tr("md.brandPromise", lang)}`, "", data.brandPromise.trim(), "");
    }
  }

  if (data.checklist.length || data.briefingMistakes.trim()) {
    lines.push(`## ${tr("md.quality", lang)}`, "");
    if (data.checklist.length) {
      lines.push(`### ${tr("md.checklist", lang)}`, "");
      for (const c of data.checklist) lines.push(`- [ ] ${c}`);
      lines.push("");
    }
    if (data.briefingMistakes.trim()) {
      lines.push(`### ${tr("md.mistakes", lang)}`, "", data.briefingMistakes.trim(), "");
    }
  }

  if (
    data.alwaysDo.trim() ||
    data.neverDo.trim() ||
    data.outOfScope.trim() ||
    data.missingInfoProtocol.trim()
  ) {
    lines.push(`## ${tr("md.rules", lang)}`, "");
    if (data.alwaysDo.trim()) lines.push(`### ${tr("md.alwaysDo", lang)}`, "", data.alwaysDo.trim(), "");
    if (data.neverDo.trim()) lines.push(`### ${tr("md.neverDo", lang)}`, "", data.neverDo.trim(), "");
    if (data.outOfScope.trim()) {
      lines.push(`### ${tr("md.outOfScope", lang)}`, "", data.outOfScope.trim(), "");
    }
    if (data.missingInfoProtocol.trim()) {
      lines.push(`### ${tr("md.missingInfo", lang)}`, "", data.missingInfoProtocol.trim(), "");
    }
  }

  return lines.join("\n");
}

/** Cursor rule files (.mdc) derived from enabled modules. */
export function generateCursorRuleFiles(data: WizardData, lang: Lang): DevRulesFile[] {
  const resolved = getResolvedModules(data);
  const out: DevRulesFile[] = [];

  const baselineIds = modulesInGroup(resolved, "baseline");
  out.push({
    path: ".cursor/rules/00-org-baseline.mdc",
    content: buildBaselineMdc(data, lang, baselineIds),
  });

  const projectIds = modulesInGroup(resolved, "project");
  if (projectIds.length) {
    out.push({
      path: ".cursor/rules/10-project-stack.mdc",
      content: buildProjectMdc(data, lang, projectIds),
    });
  }

  const apiIds = modulesInGroup(resolved, "api");
  if (apiIds.length) {
    out.push({
      path: ".cursor/rules/20-api.mdc",
      content: buildApiMdc(data, lang, apiIds),
    });
  }

  const feIds = modulesInGroup(resolved, "frontend");
  if (feIds.length) {
    out.push({
      path: ".cursor/rules/30-frontend.mdc",
      content: buildFrontendMdc(data, lang, feIds),
    });
  }

  const testIds = modulesInGroup(resolved, "testing");
  if (testIds.length) {
    out.push({
      path: ".cursor/rules/40-testing.mdc",
      content: buildTestingMdc(data, lang, testIds),
    });
  }

  return out;
}

/** All artifacts for export (AGENTS.md + .mdc files). */
export function buildDevRulesBundle(data: WizardData, lang: Lang): DevRulesFile[] {
  const agents: DevRulesFile = {
    path: "AGENTS.md",
    content: generateAgentsMd(data, lang),
  };
  return [agents, ...generateCursorRuleFiles(data, lang)];
}

export function devRulesBundleToStorageString(files: DevRulesFile[]): string {
  return files
    .map((f) => `<<<FILE ${f.path}>>>\n${f.content.trim()}\n<<<END ${f.path}>>>`)
    .join("\n\n");
}
