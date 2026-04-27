/**
 * Canonical org baseline text bundled for client-side generation.
 * Keep in sync with templates/engineering-baseline-v1.md.
 */
export const ENGINEERING_BASELINE_V1_MARKDOWN = `# Engineering baseline v1

**Version:** \`engineering-baseline-v1\`  
**Scope:** Organization-wide minimum bar for all repositories. Project-specific rules extend this document; they do not replace it.

## Security

- Follow OWASP-aligned defaults for the stack in use (injection, XSS, CSRF where applicable, authn/z, insecure deserialization, SSRF, excessive data exposure).
- Validate and sanitize all external input at trust boundaries. Prefer typed schemas (e.g. Zod) for request bodies and config.
- Dependencies: use a lockfile, run automated audits in CI, and patch high/critical issues on a defined SLA.
- Never commit secrets, tokens, or production credentials. Use environment variables or a secrets manager; rotate on exposure.
- Principle of least privilege for services, DB users, and cloud IAM.

## Secrets and credentials

- No secrets in git history. Use \`.env.example\` with dummy values only; document required keys in README.
- Production secrets live outside the repo (vault, CI secrets, managed identity). Prefer short-lived credentials where possible.
- For end-user passwords (if applicable): use a modern slow hash (e.g. Argon2 or bcrypt), unique salt per user, and rate-limit authentication attempts.

## Git, branches, and delivery

- Use a documented branch model (e.g. trunk-based or Git Flow) and stick to it per repo.
- Pull requests are required for default branch; direct pushes are exceptional and documented.
- Commits and PR titles should be readable by humans (team convention: Conventional Commits or similar—pick one).
- CI must pass required checks before merge (lint, typecheck, tests as agreed per repo).
- Deployments: know what runs in preview vs production; roll back via the same pipeline when possible.

## Code review

- At least one approval for merges to the default branch unless an emergency process is defined.
- Reviewers verify correctness, tests for risky changes, security for auth/data boundaries, and accessibility for user-facing UI changes.
- Prefer small, reviewable PRs; large changes need extra context in the description.

## Accessibility (floor)

- User-facing UI: keyboard operable, visible focus, semantic structure, labels on form controls, and text alternatives for meaningful images.
- Respect \`prefers-reduced-motion\` for non-essential animation.
- Target at least WCAG 2.2 Level AA for customer-facing surfaces unless a project explicitly documents an exception.

## Observability and errors

- Log structured, actionable events; never log secrets or full PII. Prefer correlation IDs across services.
- Do not swallow errors silently. User-facing messages must not leak internal stack traces or sensitive details.

## AI / coding assistants

- Read existing code and conventions before editing. Keep diffs minimal and scoped to the task.
- Do not add unsolicited documentation files or broad refactors unless requested.

---

*Bump the version identifier when you change non-negotiables so teams can diff expectations.*
`;
