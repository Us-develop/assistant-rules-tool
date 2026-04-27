/** Project archetypes (Tier B in the questionnaire flow). */
export const PROJECT_ARCHETYPES = [
  "static_marketing_site",
  "next_fullstack",
  "mobile_app",
  "backend_api_only",
  "library_package",
  "data_pipeline",
] as const;

export type ProjectArchetype = (typeof PROJECT_ARCHETYPES)[number];
