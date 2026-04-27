import { z } from "zod";
import { PROJECT_ARCHETYPES } from "./projectArchetypes";

export const LANGUAGES = ["nl", "en"] as const;
export type Lang = (typeof LANGUAGES)[number];

const projectArchetypeEnum = z.enum(
  PROJECT_ARCHETYPES as unknown as [string, ...string[]],
);

export const devRulesSchema = z.object({
  orgBaselineId: z.string().max(120).default("engineering-baseline-v1"),
  archetype: projectArchetypeEnum.default("next_fullstack"),
  moduleOverrides: z.record(z.string(), z.boolean()).default({}),
  hasPublicWeb: z.boolean().default(true),
  techStack: z.string().max(4000).default(""),
  architectureNotes: z.string().max(2000).default(""),
  authModel: z.enum(["none", "session", "jwt", "oauth", "other"]).default("none"),
  apiStyle: z.enum(["none", "rest", "graphql", "rpc", "other"]).default("rest"),
  deployTarget: z.string().max(300).default(""),
  gitAndReview: z.string().max(3000).default(""),
  testBar: z.string().max(2000).default(""),
  securityNotes: z.string().max(2000).default(""),
  seoNotes: z.string().max(1500).default(""),
  robotsNotes: z.string().max(1000).default(""),
});

export type DevRules = z.infer<typeof devRulesSchema>;

/**
 * Single source of truth for the wizard form shape.
 * Used for client validation, server validation, and the DB payload.
 */
const contextDocumentSchema = z.object({
  id: z.string().uuid(),
  name: z.string().max(200),
  text: z.string().max(25_000),
});

export const wizardSchema = z.object({
  devRules: devRulesSchema.default({}),

  contextDocuments: z.array(contextDocumentSchema).max(6).default([]),

  coreConviction: z.string().max(500).default(""),
  qualityAnchor: z.string().max(300).default(""),

  toneProfile: z.array(z.string().max(100)).max(10).default([]),
  customTone: z.string().max(200).default(""),
  doExamples: z.string().max(2000).default(""),
  dontExamples: z.string().max(2000).default(""),

  targetAudience: z.string().max(2000).default(""),
  channels: z.array(z.string().max(100)).max(20).default([]),
  brandPromise: z.string().max(1000).default(""),

  checklist: z.array(z.string().max(200)).max(5).default([]),
  briefingMistakes: z.string().max(2000).default(""),

  alwaysDo: z.string().max(2000).default(""),
  neverDo: z.string().max(2000).default(""),
  outOfScope: z.string().max(1000).default(""),
  missingInfoProtocol: z.string().max(1000).default(""),

  assistantName: z.string().max(100).default(""),
  description: z.string().max(500).default(""),
  outputStructure: z.string().max(500).default(""),
  variants: z.string().max(100).default(""),
  kickoffMessage: z.string().max(2000).default(""),
});

export type WizardData = z.infer<typeof wizardSchema>;

export const defaultWizardData: WizardData = wizardSchema.parse({});

/** Payload the client sends to POST /api/submissions. */
export const submissionPayloadSchema = z.object({
  language: z.enum(LANGUAGES),
  data: wizardSchema,
  generatedPrompt: z.string().max(120_000),
  kickoffMessage: z.string().max(2000).default(""),
});

export type SubmissionPayload = z.infer<typeof submissionPayloadSchema>;

export function isSubmittable(data: WizardData): boolean {
  return Boolean(data.assistantName.trim() && data.devRules.archetype);
}
