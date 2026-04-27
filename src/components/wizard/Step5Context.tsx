"use client";

import { useWizard } from "./WizardContext";
import { tr } from "@/lib/translations";
import SmartPillSelector from "./SmartPillSelector";

export default function Step5Context() {
  const { lang, data, updateData } = useWizard();
  const channelOptions = tr("rules.step5.channelPills", lang).split(",");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-1 text-xl font-semibold sm:text-2xl">{tr("rules.step5.title", lang)}</h2>
        <p className="text-(--color-muted-foreground)">{tr("rules.step5.subtitle", lang)}</p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step5.audience", lang)}</label>
        <textarea
          className="input-field min-h-[100px] resize-y"
          placeholder={tr("rules.step5.audiencePlaceholder", lang)}
          value={data.targetAudience}
          onChange={(e) => updateData({ targetAudience: e.target.value })}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step5.channels", lang)}</label>
        <SmartPillSelector
          category="tools and channels"
          options={channelOptions}
          selected={data.channels}
          onToggle={(val) => {
            const next = data.channels.includes(val)
              ? data.channels.filter((v) => v !== val)
              : [...data.channels, val];
            updateData({ channels: next });
          }}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{tr("rules.step5.brandPromise", lang)}</label>
        <textarea
          className="input-field min-h-[80px] resize-y"
          placeholder={tr("rules.step5.brandPromisePlaceholder", lang)}
          value={data.brandPromise}
          onChange={(e) => updateData({ brandPromise: e.target.value })}
        />
      </div>

      <div className="info-box">
        <p className="text-sm">{tr("rules.step5.guideTip", lang)}</p>
      </div>
    </div>
  );
}
