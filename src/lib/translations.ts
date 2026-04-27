import type { Lang } from "./wizardSchema";

type TranslationMap = Record<string, Record<Lang, string>>;

const t: TranslationMap = {
  "app.title": { nl: "Team rules craft tool", en: "Team rules craft tool" },
  "header.tagline": {
    nl: "Genereer AGENTS.md en Cursor-regels voor je repo.",
    en: "Generate AGENTS.md and Cursor rules for your repo.",
  },

  "progress.stepOf": { nl: "Stap {n} van {total}", en: "Step {n} of {total}" },

  "nav.next": { nl: "Volgende", en: "Next" },
  "nav.back": { nl: "Terug", en: "Back" },
  "nav.finish": { nl: "Genereer rules-pakket", en: "Generate rules bundle" },
  "nav.startOver": { nl: "Opnieuw beginnen", en: "Start over" },
  "nav.edit": { nl: "Bewerken", en: "Edit" },
  "nav.copy": { nl: "Kopieer", en: "Copy" },
  "nav.copied": { nl: "Gekopieerd!", en: "Copied!" },
  "nav.saving": { nl: "Opslaan…", en: "Saving…" },

  "save.success": { nl: "Je inzending is opgeslagen.", en: "Your entry has been saved." },
  "save.failed": { nl: "Kon niet opslaan — probeer opnieuw.", en: "Could not save — please try again." },
  "save.notSubmittable": {
    nl: "Vul minimaal een repo-naam en kies een archetype.",
    en: "Please enter a repo name and choose an archetype.",
  },

  "rules.documents.uploadTitle": {
    nl: "Referentiedocumenten (optioneel)",
    en: "Reference documents (optional)",
  },
  "rules.documents.uploadHint": {
    nl: "Upload bv. interne richtlijnen, ADR’s of een bestaande AGENTS.md. PDF, TXT of Markdown — max. 4 MB per bestand.",
    en: "Upload internal guidelines, ADRs, or an existing AGENTS.md. PDF, TXT, or Markdown — max 4 MB per file.",
  },
  "rules.documents.uploadButton": { nl: "Bestanden kiezen", en: "Choose files" },
  "rules.documents.uploadChars": { nl: "tekens", en: "chars" },
  "rules.documents.uploadRemove": { nl: "Verwijderen", en: "Remove" },
  "rules.documents.uploadErrorMaxFiles": {
    nl: "Maximaal {n} bestanden.",
    en: "At most {n} files.",
  },
  "rules.documents.uploadErrorGeneric": {
    nl: "Upload mislukt. Probeer een ander bestand.",
    en: "Upload failed. Try another file.",
  },
  "rules.documents.uploadErrorEmpty": {
    nl: "Geen leesbare tekst in dit bestand.",
    en: "No readable text in this file.",
  },
  "rules.documents.uploadErrorTooLarge": {
    nl: "Bestand te groot (max. 4 MB per bestand).",
    en: "File too large (max 4 MB per file).",
  },

  "rules.step3.title": { nl: "Technische principes", en: "Engineering principles" },
  "rules.step3.subtitle": {
    nl: "Wat is niet onderhandelbaar in deze codebase?",
    en: "What is non-negotiable in this codebase?",
  },
  "rules.step3.belief": { nl: "Kernprincipe (één zin)", en: "Core principle (one sentence)" },
  "rules.step3.beliefPlaceholder": {
    nl: "Bijv. 'Lees bestaande patronen voordat je refactor-t.'",
    en: "E.g. 'Read existing patterns before you refactor.'",
  },
  "rules.step3.beliefPills.simplicity": { nl: "Kleine PR’s, duidelijke scope", en: "Small PRs, clear scope" },
  "rules.step3.beliefPills.rhythm": { nl: "Types en tests voor risicovolle wijzigingen", en: "Types and tests for risky changes" },
  "rules.step3.beliefPills.benefits": { nl: "Geen secrets of PII in logs", en: "No secrets or PII in logs" },
  "rules.step3.anchor": { nl: "Kwaliteitsanker (team of standaard)", en: "Quality anchor (team or standard)" },
  "rules.step3.anchorPlaceholder": {
    nl: "Bijv. 'Zoals onze interne style guide v3'",
    en: "E.g. 'Like our internal style guide v3'",
  },
  "rules.step3.info": {
    nl: "Principes geven richting aan AI-tools en nieuwe developers.",
    en: "Principles give direction to AI tools and new developers.",
  },
  "rules.step3.guideTip": {
    nl: "Eén duidelijke kern wint van een lange algemene wensenlijst.",
    en: "One clear core beats a long vague wish list.",
  },

  "rules.step4.title": { nl: "Communicatiestijl", en: "Communication style" },
  "rules.step4.subtitle": {
    nl: "Hoe schrijven jullie PR’s, comments en interne docs?",
    en: "How do you write PRs, comments, and internal docs?",
  },
  "rules.step4.toneProfile": { nl: "Toon", en: "Tone" },
  "rules.step4.tonePills.direct": { nl: "Direct & zakelijk", en: "Direct & matter-of-fact" },
  "rules.step4.tonePills.warm": { nl: "Vriendelijk & collegiaal", en: "Friendly & collegial" },
  "rules.step4.tonePills.energetic": { nl: "Kort & actiegericht", en: "Brief & action-oriented" },
  "rules.step4.tonePlaceholder": { nl: "Eigen toonomschrijving…", en: "Describe your own tone…" },
  "rules.step4.doLabel": { nl: "✓ Wel", en: "✓ Do" },
  "rules.step4.dontLabel": { nl: "✗ Niet", en: "✗ Don't" },
  "rules.step4.doPlaceholder": {
    nl: "Bijv. 'Link altijd naar het issue; noem risico's expliciet'",
    en: "E.g. 'Always link the issue; call out risks explicitly'",
  },
  "rules.step4.dontPlaceholder": {
    nl: "Bijv. 'Geen passive-agressieve formuleringen in reviews'",
    en: "E.g. 'No passive-aggressive phrasing in reviews'",
  },
  "rules.step4.tip": {
    nl: "Concrete voorbeeldzinnen helpen mens én model.",
    en: "Concrete example lines help both people and models.",
  },
  "rules.step4.guideTip": {
    nl: "Gedragsregels met goed/slecht voorbeeld werken beter dan losse adjectieven.",
    en: "Behavior rules with good/bad examples beat loose adjectives.",
  },

  "rules.step5.title": { nl: "Teamcontext", en: "Team context" },
  "rules.step5.subtitle": {
    nl: "Wie bouwt dit, met welke tools en welke verwachtingen?",
    en: "Who builds this, with which tools, and what expectations?",
  },
  "rules.step5.audience": { nl: "Team & stakeholders", en: "Team & stakeholders" },
  "rules.step5.audiencePlaceholder": {
    nl: "Bijv. 'Platform team, 6 engineers, product owner X'",
    en: "E.g. 'Platform team, 6 engineers, product owner X'",
  },
  "rules.step5.channels": { nl: "Tools & kanalen", en: "Tools & channels" },
  "rules.step5.channelPills": {
    nl: "GitHub,GitLab,Linear,Jira,Slack,Notion,Figma",
    en: "GitHub,GitLab,Linear,Jira,Slack,Notion,Figma",
  },
  "rules.step5.brandPromise": { nl: "Productbelofte (optioneel)", en: "Product promise (optional)" },
  "rules.step5.brandPromisePlaceholder": {
    nl: "Korte zin over wat gebruikers van het product mogen verwachten.",
    en: "One short line on what users should expect from the product.",
  },
  "rules.step5.guideTip": {
    nl: "Hoe meer concrete namen (repos, teams), hoe nuttiger de uiteindelijke AGENTS.md.",
    en: "The more concrete names (repos, teams), the more useful the final AGENTS.md.",
  },

  "rules.step7.title": { nl: "Regels & scope", en: "Rules & scope" },
  "rules.step7.subtitle": {
    nl: "Grenzen voor menselijke reviewers en coding agents.",
    en: "Boundaries for human reviewers and coding agents.",
  },
  "rules.step7.alwaysDo": { nl: "Altijd doen", en: "Always do" },
  "rules.step7.alwaysDoPlaceholder": {
    nl: "Bijv. 'Run lint en typecheck vóór je vraagt om review'",
    en: "E.g. 'Run lint and typecheck before requesting review'",
  },
  "rules.step7.neverDo": { nl: "Nooit doen", en: "Never do" },
  "rules.step7.neverDoPlaceholder": {
    nl: "Bijv. 'Nooit credentials in chat of commits'",
    en: "E.g. 'Never put credentials in chat or commits'",
  },
  "rules.step7.outOfScope": { nl: "Out-of-scope gedrag", en: "Out-of-scope behavior" },
  "rules.step7.outOfScopePlaceholder": {
    nl: "Wat moet een agent zeggen/doen bij taken buiten de repo?",
    en: "What should an agent say/do for tasks outside this repo?",
  },
  "rules.step7.missingInfo": { nl: "Ontbrekende context", en: "Missing context" },
  "rules.step7.missingInfoPlaceholder": {
    nl: "Bijv. 'Stel max. 3 verduidelijkende vragen, daarna maak een voorstel'",
    en: "E.g. 'Ask at most 3 clarifying questions, then propose a plan'",
  },
  "rules.step7.guideTip": {
    nl: "Expliciet altijd/nooit voorkomt dat een model gaat improviseren waar je dat niet wilt.",
    en: "Explicit always/never rules stop the model from improvising where you don't want it.",
  },

  "output.title": { nl: "Je rules-pakket is klaar!", en: "Your rules bundle is ready!" },
  "output.completeness": { nl: "Volledigheid", en: "Completeness" },
  "output.charCount": { nl: "Tekens", en: "Characters" },
    "output.tabKickoff": { nl: "Kick-off bericht", en: "Kick-off message" },
  "output.maxCharsHint": { nl: "Grote export (tot ~120k tekens)", en: "Large export (up to ~120k chars)" },
  "output.saveShare": { nl: "Opslaan & delen", en: "Save & share" },
  "output.actionCopy": { nl: "Kopiëer", en: "Copy" },
  "output.createLink": { nl: "Creëer een link", en: "Create a link" },
  "output.downloadPdf": { nl: "Download pdf versie", en: "Download PDF" },
  "output.sendEmail": { nl: "Verstuur per email", en: "Send by email" },
  "output.copyOk": { nl: "Gekopieerd naar het klembord", en: "Copied to clipboard" },
  "output.copyFail": { nl: "Kopiëren mislukt", en: "Copy failed" },
  "output.linkCopied": { nl: "Link gekopieerd naar het klembord", en: "Link copied to clipboard" },
  "output.linkFailed": { nl: "Link maken mislukt. Controleer of de database klaar is.", en: "Could not create link. Check the database is set up." },
  "output.nothingToExport": { nl: "Geen kick-off tekst om te delen.", en: "No kick-off text to export." },

  "sharePage.title": { nl: "Gedeeld rules-pakket", en: "Shared rules bundle" },
  "sharePage.sub": { nl: "Read-only weergave van AGENTS.md / export.", en: "Read-only view of the exported rules." },
  "sharePage.back": { nl: "Terug naar de wizard", en: "Back to the wizard" },



  "rules.step1.title": { nl: "Archetype & modules", en: "Archetype & modules" },
  "rules.step1.subtitle": {
    nl: "Kies het projecttype, pas modules aan en koppel aan jullie org baseline.",
    en: "Pick the project type, tune modules, and link your org baseline.",
  },
  "rules.step1.baselineId": { nl: "Org baseline-versie", en: "Org baseline version" },
  "rules.step1.baselineIdPlaceholder": {
    nl: "engineering-baseline-v1",
    en: "engineering-baseline-v1",
  },
  "rules.step1.publicWeb": { nl: "Publiek weboppervlak (SEO / robots relevant)", en: "Public web surface (SEO / robots relevant)" },
  "rules.step1.publicWebHint": {
    nl: "Zet uit voor interne API’s of libraries — SEO- en robots-modules worden dan standaard uit.",
    en: "Turn off for internal APIs or libraries — SEO and robots modules default off.",
  },
  "rules.step1.modules": { nl: "Rule-modules", en: "Rule modules" },
  "rules.step1.modulesHint": {
    nl: "Aan/uit per module. Archetype bepaalt de start; aanpassingen zijn overrides.",
    en: "Toggle modules on/off. The archetype sets defaults; your toggles are overrides.",
  },
  "rules.step1.info": {
    nl: "Tier B: één archetype bepaalt welke onderdelen (API, SEO, …) standaard aan staan. Tier C: vul later per stap details in.",
    en: "Tier B: one archetype decides which areas (API, SEO, …) default on. Tier C: add detail per step later.",
  },

  "dev.archetype.static_marketing_site": { nl: "Statische marketing site", en: "Static marketing site" },
  "dev.archetype.static_marketing_site.hint": { nl: "Landing, content, SEO", en: "Landing pages, content, SEO" },
  "dev.archetype.next_fullstack": { nl: "Next.js full-stack", en: "Next.js full-stack" },
  "dev.archetype.next_fullstack.hint": { nl: "App Router, API routes, UI", en: "App Router, API routes, UI" },
  "dev.archetype.mobile_app": { nl: "Mobile app", en: "Mobile app" },
  "dev.archetype.mobile_app.hint": { nl: "RN/Flutter + backend API", en: "RN/Flutter + backend API" },
  "dev.archetype.backend_api_only": { nl: "Backend API", en: "Backend API only" },
  "dev.archetype.backend_api_only.hint": { nl: "REST/GraphQL/RPC, geen web-UI", en: "REST/GraphQL/RPC, no web UI" },
  "dev.archetype.library_package": { nl: "Library / package", en: "Library / package" },
  "dev.archetype.library_package.hint": { nl: "npm/pip crate, minimale UI", en: "npm/pip crate, minimal UI" },
  "dev.archetype.data_pipeline": { nl: "Data / ETL", en: "Data / ETL" },
  "dev.archetype.data_pipeline.hint": { nl: "Batch, workflows, geen publieke site", en: "Batch, workflows, no public site" },

  "rules.step2.title": { nl: "Stack & delivery", en: "Stack & delivery" },
  "rules.step2.subtitle": {
    nl: "Tech stack, architectuur, auth, API-stijl, Git, tests en security-notities.",
    en: "Tech stack, architecture, auth, API style, Git, tests, and security notes.",
  },
  "rules.step2.techStack": { nl: "Tech stack", en: "Tech stack" },
  "rules.step2.techStackPlaceholder": {
    nl: "Bijv. Node 22, Next 15, React 19, Tailwind 4, Drizzle, MySQL …",
    en: "E.g. Node 22, Next 15, React 19, Tailwind 4, Drizzle, MySQL …",
  },
  "rules.step2.architecture": { nl: "Architectuur & mappen", en: "Architecture & folders" },
  "rules.step2.architecturePlaceholder": {
    nl: "Feature folders, laagstructuur, importgrenzen …",
    en: "Feature folders, layers, import boundaries …",
  },
  "rules.step2.auth": { nl: "Authenticatie", en: "Authentication" },
  "rules.step2.apiStyle": { nl: "API-stijl", en: "API style" },
  "rules.step2.deploy": { nl: "Deploy / hosting", en: "Deploy / hosting" },
  "rules.step2.deployPlaceholder": { nl: "Bijv. Vercel, k8s, Combell …", en: "E.g. Vercel, k8s, managed VM …" },
  "rules.step2.gitReview": { nl: "Git, PR, review, CI", en: "Git, PRs, review, CI" },
  "rules.step2.gitReviewPlaceholder": {
    nl: "Branch model, verplichte checks, wie mag mergen …",
    en: "Branch model, required checks, who merges …",
  },
  "rules.step2.testBar": { nl: "Testdrempel vóór merge", en: "Test bar before merge" },
  "rules.step2.testBarPlaceholder": {
    nl: "Bijv. lint, typecheck, unit tests, Playwright smoke …",
    en: "E.g. lint, typecheck, unit tests, Playwright smoke …",
  },
  "rules.step2.security": { nl: "Security (project-specifiek)", en: "Security (project-specific)" },
  "rules.step2.securityPlaceholder": {
    nl: "Threat model, auth flows, headers, uploads …",
    en: "Threat model, auth flows, headers, uploads …",
  },
  "rules.step2.seo": { nl: "SEO-notities", en: "SEO notes" },
  "rules.step2.seoPlaceholder": { nl: "Canonicals, metadata, sitemap …", en: "Canonicals, metadata, sitemap …" },
  "rules.step2.robots": { nl: "robots / noindex", en: "robots / noindex" },
  "rules.step2.robotsPlaceholder": {
    nl: "Staging noindex, sitemap-URL …",
    en: "Staging noindex, sitemap URL …",
  },
  "rules.step2.info": {
    nl: "Dit voedt de project-overlay; de org baseline blijft de vloer voor heel het team.",
    en: "This feeds the project overlay; the org baseline stays the floor for the whole team.",
  },

  "rules.step6.title": { nl: "PR- & mergekwaliteit", en: "PR & merge quality" },
  "rules.step6.subtitle": {
    nl: "Checklist voor reviewers en CI — niet alleen voor AI-output.",
    en: "Checklist for reviewers and CI — not only for AI output.",
  },
  "rules.step6.checklist": { nl: "Merge-criteria (max. 5)", en: "Merge criteria (max. 5)" },
  "rules.step6.checklistPlaceholder": {
    nl: "Voeg een criterium toe …",
    en: "Add a criterion …",
  },
  "rules.step6.pill.tests": { nl: "Tests groen?", en: "Tests passing?" },
  "rules.step6.pill.types": { nl: "Types / lint schoon?", en: "Types / lint clean?" },
  "rules.step6.pill.a11y": { nl: "A11y voor UI-wijzigingen?", en: "A11y for UI changes?" },
  "rules.step6.mistakes": { nl: "Veelvoorkomende PR-problemen", en: "Common PR issues" },
  "rules.step6.mistakesPlaceholder": {
    nl: "Bijv. ontbrekende migraties, te grote PR’s …",
    en: "E.g. missing migrations, oversized PRs …",
  },
  "rules.step6.info": {
    nl: "Concrete merge-criteria verslaan vage ‘even reviewen’.",
    en: "Concrete merge criteria beat vague ‘please review’.",
  },

  "rules.step8.title": { nl: "Repo-identiteit & export", en: "Repo identity & export" },
  "rules.step8.subtitle": {
    nl: "Naam voor het pakket en optionele kick-off voor nieuwe devs.",
    en: "Name for the bundle and optional kick-off for new devs.",
  },
  "rules.step8.repoName": { nl: "Repo / teamnaam", en: "Repo / team name" },
  "rules.step8.repoNamePlaceholder": { nl: "assistant-craft-tool", en: "my-product-web" },
  "rules.step8.variants": { nl: "Tooling-notitie (optioneel)", en: "Tooling note (optional)" },
  "rules.step8.variantsPlaceholder": {
    nl: "Bijv. Cursor + Claude Code",
    en: "E.g. Cursor + Claude Code",
  },
  "rules.step8.description": { nl: "Eén zin beschrijving", en: "One-line description" },
  "rules.step8.descriptionPlaceholder": {
    nl: "Bijv. 'Regels voor onze Next.js monorepo'",
    en: "E.g. 'Rules for our Next.js monorepo'",
  },
  "rules.step8.outputNote": { nl: "Extra exportnotitie", en: "Extra export note" },
  "rules.step8.outputNoteSub": {
    nl: "Vrij veld voor bv. paden naar interne docs.",
    en: "Free field e.g. paths to internal docs.",
  },
  "rules.step8.outputStructurePlaceholder": {
    nl: "Bijv. 'Plaats AGENTS.md in root; .cursor/rules uit zip'",
    en: "E.g. 'Put AGENTS.md in repo root; copy .cursor/rules'",
  },
  "rules.step8.kickoff": { nl: "Kick-off voor nieuwe devs", en: "Kick-off for new devs" },
  "rules.step8.kickoffSub": {
    nl: "Korte eerste boodschap bij onboarding (optioneel).",
    en: "Short first message when onboarding (optional).",
  },
  "rules.step8.kickoffPlaceholder": {
    nl: "Welkom — lees AGENTS.md en open .cursor/rules vóór je eerste PR.",
    en: "Welcome — read AGENTS.md and skim .cursor/rules before your first PR.",
  },
  "rules.step8.guideTip": {
    nl: "Je krijgt AGENTS.md plus .cursor/rules/*.mdc met juiste globs. Houd bestanden gefocust; splits later verder op als ze te lang worden.",
    en: "You get AGENTS.md plus .cursor/rules/*.mdc with appropriate globs. Keep files focused; split further if they grow too long.",
  },

  "dev.auth.none": { nl: "Geen", en: "None" },
  "dev.auth.session": { nl: "Sessie / cookies", en: "Session / cookies" },
  "dev.auth.jwt": { nl: "JWT / bearer", en: "JWT / bearer" },
  "dev.auth.oauth": { nl: "OAuth / SSO", en: "OAuth / SSO" },
  "dev.auth.other": { nl: "Anders", en: "Other" },

  "dev.api.none": { nl: "Geen HTTP API", en: "No HTTP API" },
  "dev.api.rest": { nl: "REST", en: "REST" },
  "dev.api.graphql": { nl: "GraphQL", en: "GraphQL" },
  "dev.api.rpc": { nl: "RPC (tRPC, gRPC, …)", en: "RPC (tRPC, gRPC, …)" },
  "dev.api.other": { nl: "Anders", en: "Other" },

  "dev.cursor.baselinePointer": {
    nl: "Verplicht: volg org baseline `{id}`.",
    en: "Required: follow org baseline `{id}`.",
  },
  "dev.cursor.baselineShort1": {
    nl: "Geen secrets in git; gebruik env of een secrets manager.",
    en: "No secrets in git; use env or a secrets manager.",
  },
  "dev.cursor.baselineShort2": {
    nl: "PR + review vóór merge; CI groen volgens teamafspraak.",
    en: "PR + review before merge; CI green per team agreement.",
  },
  "dev.cursor.baselineShort3": {
    nl: "Geen PII of secrets in logs; fouten niet slikken.",
    en: "No PII or secrets in logs; do not swallow errors.",
  },
  "dev.cursor.fullBaselineInAgents": {
    nl: "Volledige baseline staat in AGENTS.md onder 'Org baseline'.",
    en: "Full baseline text is in AGENTS.md under 'Org baseline'.",
  },

  "dev.section.securityNotes": { nl: "Security-notities", en: "Security notes" },
  "dev.section.secrets": { nl: "Secrets", en: "Secrets" },
  "dev.section.project": { nl: "Project", en: "Project" },
  "dev.section.techStack": { nl: "Tech stack", en: "Tech stack" },
  "dev.section.architecture": { nl: "Architectuur", en: "Architecture" },
  "dev.section.gitDeploy": { nl: "Git & deploy", en: "Git & deploy" },
  "dev.section.codeReview": { nl: "Code review", en: "Code review" },
  "dev.section.deploy": { nl: "Deploy", en: "Deploy" },
  "dev.section.auth": { nl: "Authenticatie", en: "Authentication" },
  "dev.section.observability": { nl: "Observability", en: "Observability" },
  "dev.section.api": { nl: "API", en: "API" },
  "dev.section.apiStyle": { nl: "API-stijl", en: "API style" },
  "dev.section.frontend": { nl: "Frontend / webkwaliteit", en: "Frontend / web quality" },
  "dev.section.seo": { nl: "SEO", en: "SEO" },
  "dev.section.robots": { nl: "robots.txt / crawling", en: "robots.txt / crawling" },
  "dev.section.a11y": { nl: "Toegankelijkheid", en: "Accessibility" },
  "dev.section.responsive": { nl: "Responsive", en: "Responsive" },
  "dev.section.testing": { nl: "Testing", en: "Testing" },
  "dev.section.baselineAdditions": { nl: "Baseline-aanvullingen", en: "Baseline additions" },

  "dev.secrets.defaults": {
    nl: "Gebruik `.env.example`; nooit echte waarden committen. Roteer bij lek.",
    en: "Use `.env.example`; never commit real values. Rotate on leak.",
  },
  "dev.codeReview.defaults": {
    nl: "Minstens één reviewer; security- en datawijzigingen extra aandacht; kleine PR’s verkiezen boven mega-PR’s.",
    en: "At least one reviewer; extra scrutiny on security and data changes; prefer small PRs over mega-PRs.",
  },
  "dev.observability.defaults": {
    nl: "Gestructuurde logs, correlation ID waar meerdere services; geen secrets/PII in logs.",
    en: "Structured logs, correlation ID across services; no secrets/PII in logs.",
  },
  "dev.api.defaults": {
    nl: "Consistente error shape; versieer breaking changes; idempotentie voor mutaties waar nodig; documenteer OpenAPI/schema indien van toepassing.",
    en: "Consistent error shape; version breaking changes; idempotency for mutations where needed; document OpenAPI/schema when applicable.",
  },
  "dev.seo.defaults": {
    nl: "Unieke titels/meta per pagina; canonical URL’s; controleer indexatie per omgeving.",
    en: "Unique titles/meta per page; canonical URLs; control indexing per environment.",
  },
  "dev.robots.defaults": {
    nl: "Staging/test: `noindex` waar nodig; koppel sitemap in productie.",
    en: "Staging/test: `noindex` where needed; link sitemap in production.",
  },
  "dev.a11y.defaults": {
    nl: "WCAG 2.2 AA als doel voor klant-UI; toetsenbord, focus, labels, betekenisvolle headings.",
    en: "Target WCAG 2.2 AA for customer UI; keyboard, focus, labels, meaningful headings.",
  },
  "dev.responsive.defaults": {
    nl: "Mobile-first of expliciete breakpoints; touch targets; test op kleine viewports.",
    en: "Mobile-first or explicit breakpoints; touch targets; test small viewports.",
  },
  "dev.testing.defaults": {
    nl: "Definieer wat vóór merge moet draaien (lint, types, unit, e2e smoke). Geen flakende tests op de hoofdbranch.",
    en: "Define what must run before merge (lint, types, unit, e2e smoke). No flaky tests on the main branch.",
  },

  "dev.agents.meta": { nl: "Meta", en: "Meta" },
  "dev.agents.archetype": { nl: "Archetype", en: "Archetype" },
  "dev.agents.baseline": { nl: "Baseline-id", en: "Baseline id" },
  "dev.agents.publicWeb": { nl: "Publiek web", en: "Public web" },
  "dev.agents.yes": { nl: "ja", en: "yes" },
  "dev.agents.no": { nl: "nee", en: "no" },
  "dev.agents.enabledModules": { nl: "Ingeschakelde modules", en: "Enabled modules" },
  "dev.agents.fullBaseline": { nl: "Volledige org baseline", en: "Full org baseline" },
  "dev.agents.engineeringPrinciples": {
    nl: "Technische principes",
    en: "Engineering principles",
  },
  "dev.agents.qualityAnchor": { nl: "Kwaliteitsanker", en: "Quality anchor" },
  "dev.agents.communication": {
    nl: "Communicatie (PR’s, docs)",
    en: "Communication (PRs, docs)",
  },
  "dev.agents.teamContext": { nl: "Teamcontext", en: "Team context" },

  "md.role": { nl: "## Rol & expertise", en: "## Role & expertise" },
  "md.conviction": { nl: "## Kernovertuiging", en: "## Core conviction" },
  "md.tone": { nl: "## Toon & stijl", en: "## Tone & style" },
  "md.do": { nl: "### ✓ Wel", en: "### ✓ Do" },
  "md.dont": { nl: "### ✗ Niet", en: "### ✗ Don't" },
  "md.context": { nl: "## Context", en: "## Context" },
  "md.audience": { nl: "### Doelgroep", en: "### Target audience" },
  "md.channels": { nl: "### Kanalen", en: "### Channels" },
  "md.brandPromise": { nl: "### Merkbelofte", en: "### Brand promise" },
  "md.quality": { nl: "## Kwaliteitsfilter", en: "## Quality filter" },
  "md.checklist": { nl: "### Checklist", en: "### Checklist" },
  "md.mistakes": { nl: "### Veelgemaakte fouten", en: "### Common mistakes" },
  "md.rules": { nl: "## Regels & scope", en: "## Rules & scope" },
  "md.alwaysDo": { nl: "### Altijd doen", en: "### Always do" },
  "md.neverDo": { nl: "### Nooit doen", en: "### Never do" },
  "md.outOfScope": { nl: "### Out-of-scope", en: "### Out-of-scope" },
  "md.missingInfo": { nl: "### Ontbrekende info", en: "### Missing info" },
  "md.output": { nl: "## Output", en: "## Output" },
  "md.structure": { nl: "### Structuur", en: "### Structure" },
  "md.length": { nl: "### Lengtelimieten", en: "### Length limits" },
  "md.variants": { nl: "### Varianten", en: "### Variants" },
};

export function tr(key: string, lang: Lang): string {
  return t[key]?.[lang] ?? key;
}
