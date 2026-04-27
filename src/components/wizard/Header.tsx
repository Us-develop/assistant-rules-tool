"use client";

import Image from "next/image";
import { useWizard } from "./WizardContext";
import { tr } from "@/lib/translations";

export default function Header() {
  const { lang, setLang, data, setWizardMode } = useWizard();

  return (
    <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-card)/85 pt-[max(0.75rem,env(safe-area-inset-top,0px))] backdrop-blur-md">
      <div className="wizard-shell flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-us.svg"
            alt="Us"
            width={83}
            height={40}
            className="h-8 w-auto shrink-0"
            priority
          />
          <span className="hidden text-xs text-(--color-muted-foreground) sm:inline">
            {tr("header.tagline", lang)}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div
            className="flex max-w-full items-center gap-0.5 rounded-full bg-(--color-muted) p-1"
            role="group"
            aria-label={tr("header.modeGroup", lang)}
          >
            {(["assistant", "dev_rules"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setWizardMode(mode)}
                className={`max-w-[140px] truncate rounded-full px-2.5 py-1 text-xs font-medium transition-all sm:max-w-none sm:px-3 sm:text-sm ${
                  data.wizardMode === mode
                    ? "bg-(--color-primary) text-(--color-primary-foreground)"
                    : "text-(--color-muted-foreground)"
                }`}
              >
                {tr(`header.mode.${mode}`, lang)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-full bg-(--color-muted) p-1">
            {(["nl", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
                  lang === code
                    ? "bg-(--color-primary) text-(--color-primary-foreground)"
                    : "text-(--color-muted-foreground)"
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
