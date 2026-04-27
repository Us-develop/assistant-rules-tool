"use client";

import { useWizard } from "./WizardContext";
import { tr } from "@/lib/translations";

export default function DevStep2Stack() {
  const { lang, data, updateData } = useWizard();
  const d = data.devRules;

  const patch = (partial: Partial<typeof d>) =>
    updateData({ devRules: { ...data.devRules, ...partial } });

  const authOptions = ["none", "session", "jwt", "oauth", "other"] as const;
  const apiOptions = ["none", "rest", "graphql", "rpc", "other"] as const;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-1 text-xl font-semibold sm:text-2xl">{tr("rules.step2.title", lang)}</h2>
        <p className="text-(--color-muted-foreground)">{tr("rules.step2.subtitle", lang)}</p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.techStack", lang)}</label>
        <textarea
          className="input-field min-h-[120px] resize-y"
          placeholder={tr("rules.step2.techStackPlaceholder", lang)}
          value={d.techStack}
          onChange={(e) => patch({ techStack: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.architecture", lang)}</label>
        <textarea
          className="input-field min-h-[100px] resize-y"
          placeholder={tr("rules.step2.architecturePlaceholder", lang)}
          value={d.architectureNotes}
          onChange={(e) => patch({ architectureNotes: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">{tr("rules.step2.auth", lang)}</label>
          <select
            className="input-field"
            value={d.authModel}
            onChange={(e) => patch({ authModel: e.target.value as (typeof authOptions)[number] })}
          >
            {authOptions.map((o) => (
              <option key={o} value={o}>
                {tr(`dev.auth.${o}`, lang)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">{tr("rules.step2.apiStyle", lang)}</label>
          <select
            className="input-field"
            value={d.apiStyle}
            onChange={(e) => patch({ apiStyle: e.target.value as (typeof apiOptions)[number] })}
          >
            {apiOptions.map((o) => (
              <option key={o} value={o}>
                {tr(`dev.api.${o}`, lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.deploy", lang)}</label>
        <input
          type="text"
          className="input-field"
          placeholder={tr("rules.step2.deployPlaceholder", lang)}
          value={d.deployTarget}
          onChange={(e) => patch({ deployTarget: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.gitReview", lang)}</label>
        <textarea
          className="input-field min-h-[100px] resize-y"
          placeholder={tr("rules.step2.gitReviewPlaceholder", lang)}
          value={d.gitAndReview}
          onChange={(e) => patch({ gitAndReview: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.testBar", lang)}</label>
        <textarea
          className="input-field min-h-[80px] resize-y"
          placeholder={tr("rules.step2.testBarPlaceholder", lang)}
          value={d.testBar}
          onChange={(e) => patch({ testBar: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step2.security", lang)}</label>
        <textarea
          className="input-field min-h-[80px] resize-y"
          placeholder={tr("rules.step2.securityPlaceholder", lang)}
          value={d.securityNotes}
          onChange={(e) => patch({ securityNotes: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">{tr("rules.step2.seo", lang)}</label>
          <textarea
            className="input-field min-h-[72px] resize-y"
            placeholder={tr("rules.step2.seoPlaceholder", lang)}
            value={d.seoNotes}
            onChange={(e) => patch({ seoNotes: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">{tr("rules.step2.robots", lang)}</label>
          <textarea
            className="input-field min-h-[72px] resize-y"
            placeholder={tr("rules.step2.robotsPlaceholder", lang)}
            value={d.robotsNotes}
            onChange={(e) => patch({ robotsNotes: e.target.value })}
          />
        </div>
      </div>

      <div className="info-box">
        <p className="text-sm">{tr("rules.step2.info", lang)}</p>
      </div>
    </div>
  );
}
