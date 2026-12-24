"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Block, Btn, Note, Table, Tag } from "../ui";

export default function Integraciones({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.integraciones");
  const steps = t.raw("steps") as { tool: string; done: string }[];
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (step >= steps.length) return;
    const id = setTimeout(() => setStep((s) => s + 1), 700);
    return () => clearTimeout(id);
  }, [running, step, steps.length]);

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={t.raw("head") as string[]} rows={(t.raw("today") as string[][]).map(([tool, says, how]) => [tool, says, <Tag key="h" tone="wait">{how}</Tag>])} />
      </Block>
    );

  const done = running && step >= steps.length;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Btn primary disabled={running && !done} onClick={() => { setStep(0); setRunning(true); }}>{t("simulate")}</Btn>
        <Note>{done && t("done")}</Note>
      </div>
      <Block title={t("flow")}>
        <ol>
          {steps.map((s, i) => {
            const ready = running && i < step;
            return (
              <li key={s.tool} className="flex items-start gap-3 border-b border-neutral-100 py-3 text-sm">
                <span className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded border ${ready ? "border-primary-700 bg-primary-700 text-white" : "border-neutral-300"}`}>
                  {ready && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <span>
                  <span className="block font-medium text-neutral-900">{s.tool}</span>
                  <span className="text-neutral-500">{ready ? s.done : t("waiting")}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </Block>
    </div>
  );
}
