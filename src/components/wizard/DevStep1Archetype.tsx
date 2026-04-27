"use client";

import ContextDocumentUpload from "./ContextDocumentUpload";
import { useWizard } from "./WizardContext";
import { tr } from "@/lib/translations";
import {
  PROJECT_ARCHETYPES,
  type ProjectArchetype,
  type RuleModuleId,
  RULE_MODULES,
  getModuleDefaultsForProfile,
  getResolvedModules,
  ruleModuleLabel,
} from "@/lib/ruleModules";

export default function DevStep1Archetype() {
  const { lang, data, updateData } = useWizard();
  const resolved = getResolvedModules(data);
  const defaults = getModuleDefaultsForProfile(data);

  const setArchetype = (archetype: ProjectArchetype) => {
    updateData({
      devRules: {
        ...data.devRules,
        archetype,
        moduleOverrides: {},
      },
    });
  };

  const toggleModule = (id: RuleModuleId) => {
    const effective = resolved[id];
    const newEffective = !effective;
    const defaultVal = defaults[id];
    const overrides = { ...data.devRules.moduleOverrides };
    if (newEffective === defaultVal) {
      delete overrides[id];
    } else {
      overrides[id] = newEffective;
    }
    updateData({
      devRules: { ...data.devRules, moduleOverrides: overrides },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-1 text-xl font-semibold sm:text-2xl">{tr("rules.step1.title", lang)}</h2>
        <p className="text-(--color-muted-foreground)">{tr("rules.step1.subtitle", lang)}</p>
      </div>

      <ContextDocumentUpload
        lang={lang}
        documents={data.contextDocuments}
        onChange={(contextDocuments) => updateData({ contextDocuments })}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {PROJECT_ARCHETYPES.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setArchetype(a)}
            className={`selection-card flex flex-col items-start gap-2 text-left ${
              data.devRules.archetype === a ? "active" : ""
            }`}
          >
            <span className="text-sm font-medium">{tr(`dev.archetype.${a}`, lang)}</span>
            <span className="text-xs text-(--color-muted-foreground)">
              {tr(`dev.archetype.${a}.hint`, lang)}
            </span>
          </button>
        ))}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step1.baselineId", lang)}</label>
        <input
          type="text"
          className="input-field"
          placeholder={tr("rules.step1.baselineIdPlaceholder", lang)}
          value={data.devRules.orgBaselineId}
          onChange={(e) =>
            updateData({ devRules: { ...data.devRules, orgBaselineId: e.target.value } })
          }
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          className="mt-1 size-4 rounded border-(--color-border)"
          checked={data.devRules.hasPublicWeb}
          onChange={(e) =>
            updateData({ devRules: { ...data.devRules, hasPublicWeb: e.target.checked } })
          }
        />
        <span className="text-sm">
          <span className="font-medium">{tr("rules.step1.publicWeb", lang)}</span>
          <span className="mt-0.5 block text-(--color-muted-foreground)">
            {tr("rules.step1.publicWebHint", lang)}
          </span>
        </span>
      </label>

      <div>
        <h3 className="mb-2 text-sm font-medium">{tr("rules.step1.modules", lang)}</h3>
        <p className="mb-3 text-xs text-(--color-muted-foreground)">{tr("rules.step1.modulesHint", lang)}</p>
        <ul className="space-y-2">
          {RULE_MODULES.map((id) => (
            <li key={id}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-4 rounded border-(--color-border)"
                  checked={resolved[id]}
                  onChange={() => toggleModule(id)}
                />
                {ruleModuleLabel(id, lang)}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="info-box">
        <p className="text-sm">{tr("rules.step1.info", lang)}</p>
      </div>
    </div>
  );
}
