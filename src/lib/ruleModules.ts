import type { ProjectArchetype } from "./projectArchetypes";
import type { WizardData } from "./wizardSchema";

export { PROJECT_ARCHETYPES, type ProjectArchetype } from "./projectArchetypes";

/** Rule modules that can be toggled per archetype or manually overridden. */
export const RULE_MODULES = [
  "tech_stack",
  "architecture",
  "security",
  "secrets_credentials",
  "api",
  "git_deploy",
  "code_review",
  "seo",
  "robots",
  "accessibility",
  "responsive",
  "testing",
  "observability",
] as const;

export type RuleModuleId = (typeof RULE_MODULES)[number];

const ALL_TRUE: Record<RuleModuleId, boolean> = {
  tech_stack: true,
  architecture: true,
  security: true,
  secrets_credentials: true,
  api: true,
  git_deploy: true,
  code_review: true,
  seo: true,
  robots: true,
  accessibility: true,
  responsive: true,
  testing: true,
  observability: true,
};

const webish: Partial<Record<RuleModuleId, boolean>> = {
  seo: true,
  robots: true,
  accessibility: true,
  responsive: true,
};

const noWeb: Partial<Record<RuleModuleId, boolean>> = {
  seo: false,
  robots: false,
  responsive: false,
};

const apiHeavy: Partial<Record<RuleModuleId, boolean>> = {
  api: true,
  seo: false,
  robots: false,
  accessibility: false,
  responsive: false,
};

const minimalUi: Partial<Record<RuleModuleId, boolean>> = {
  seo: false,
  robots: false,
  accessibility: true,
  responsive: true,
};

/**
 * Default enabled modules per archetype (before public-web adjustment and user overrides).
 */
export const DEFAULT_MODULES_BY_ARCHETYPE: Record<ProjectArchetype, Record<RuleModuleId, boolean>> = {
  static_marketing_site: { ...ALL_TRUE, ...noWeb, ...webish, api: false },
  next_fullstack: { ...ALL_TRUE },
  mobile_app: {
    ...ALL_TRUE,
    ...noWeb,
    ...minimalUi,
    seo: false,
    robots: false,
    api: true,
  },
  backend_api_only: {
    ...ALL_TRUE,
    ...apiHeavy,
    accessibility: false,
    responsive: false,
  },
  library_package: {
    ...ALL_TRUE,
    ...noWeb,
    seo: false,
    robots: false,
    accessibility: false,
    responsive: false,
    api: false,
    git_deploy: true,
  },
  data_pipeline: {
    ...ALL_TRUE,
    ...noWeb,
    seo: false,
    robots: false,
    accessibility: false,
    responsive: false,
    api: false,
  },
};

/** Archetype defaults plus public-web adjustment, before user module overrides. */
export function getModuleDefaultsForProfile(data: WizardData): Record<RuleModuleId, boolean> {
  if (data.wizardMode !== "dev_rules") {
    return { ...DEFAULT_MODULES_BY_ARCHETYPE.next_fullstack };
  }
  const { archetype, hasPublicWeb } = data.devRules;
  const arch = archetype as ProjectArchetype;
  const base = { ...DEFAULT_MODULES_BY_ARCHETYPE[arch] };
  if (!hasPublicWeb) {
    base.seo = false;
    base.robots = false;
  }
  return base;
}

export function getResolvedModules(data: WizardData): Record<RuleModuleId, boolean> {
  const base = getModuleDefaultsForProfile(data);
  if (data.wizardMode !== "dev_rules") {
    return base;
  }
  const { moduleOverrides } = data.devRules;
  for (const id of RULE_MODULES) {
    if (id in moduleOverrides) {
      base[id] = moduleOverrides[id]!;
    }
  }
  return base;
}

/**
 * Cursor: where each module’s guidance is emitted (file group + frontmatter hints).
 * See generateDevRules.ts for how files are assembled.
 */
export type CursorFileGroup = "baseline" | "project" | "api" | "frontend" | "testing";

export const MODULE_CURSOR_PLACEMENT: Record<
  RuleModuleId,
  { group: CursorFileGroup; alwaysApply: boolean; globs: string | null }
> = {
  tech_stack: { group: "project", alwaysApply: false, globs: "**/*.{ts,tsx,js,jsx,mjs,cjs}" },
  architecture: { group: "project", alwaysApply: false, globs: "**/*.{ts,tsx,js,jsx}" },
  security: { group: "baseline", alwaysApply: true, globs: null },
  secrets_credentials: { group: "baseline", alwaysApply: true, globs: null },
  git_deploy: { group: "project", alwaysApply: false, globs: "**/*" },
  code_review: { group: "project", alwaysApply: false, globs: "**/*" },
  api: { group: "api", alwaysApply: false, globs: "**/api/**/*,**/route.ts,**/routes/**/*,**/trpc/**/*" },
  seo: { group: "frontend", alwaysApply: false, globs: "**/*.{tsx,jsx},**/app/**/*,**/pages/**/*" },
  robots: { group: "frontend", alwaysApply: false, globs: "**/robots.{ts,txt},**/app/**" },
  accessibility: { group: "frontend", alwaysApply: false, globs: "**/*.{tsx,jsx,css}" },
  responsive: { group: "frontend", alwaysApply: false, globs: "**/*.{tsx,jsx,css}" },
  testing: { group: "testing", alwaysApply: false, globs: "**/*.{test,spec}.{ts,tsx,js,jsx},**/e2e/**/*" },
  observability: { group: "project", alwaysApply: false, globs: "**/*.{ts,tsx,js,jsx}" },
};

/** Human labels for module checkboxes (EN). */
export const RULE_MODULE_LABELS_EN: Record<RuleModuleId, string> = {
  tech_stack: "Tech stack",
  architecture: "Architecture & folders",
  security: "Security",
  secrets_credentials: "Secrets & credentials",
  api: "API & HTTP handlers",
  git_deploy: "Git & deploy",
  code_review: "Code review",
  seo: "SEO",
  robots: "robots.txt / crawling",
  accessibility: "Accessibility",
  responsive: "Responsive layout",
  testing: "Testing",
  observability: "Observability & logging",
};

/** Human labels (NL). */
export const RULE_MODULE_LABELS_NL: Record<RuleModuleId, string> = {
  tech_stack: "Tech stack",
  architecture: "Architectuur & mappen",
  security: "Security",
  secrets_credentials: "Secrets & credentials",
  api: "API & HTTP",
  git_deploy: "Git & deploy",
  code_review: "Code review",
  seo: "SEO",
  robots: "robots.txt / crawlen",
  accessibility: "Toegankelijkheid",
  responsive: "Responsive layout",
  testing: "Testen",
  observability: "Observability & logging",
};

export function ruleModuleLabel(id: RuleModuleId, lang: "en" | "nl"): string {
  return lang === "nl" ? RULE_MODULE_LABELS_NL[id] : RULE_MODULE_LABELS_EN[id];
}
