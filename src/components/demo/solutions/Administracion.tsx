"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Block, Btn, Note, Table, Tag } from "../ui";

export default function Administracion({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.administracion");
  const rules = t.raw("rules") as string[];
  const [doc, setDoc] = useState(0); // 0 sin leer, 1 leído, 2 aprobado
  const [on, setOn] = useState([true, true, false]);

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={t.raw("head") as string[]} rows={t.raw("chores") as string[][]} />
      </Block>
    );

  return (
    <div className="space-y-8">
      <Block title={t("inbox")}>
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm">
          <span className="font-medium text-neutral-900">{t("file")}</span>
          {doc === 0 ? <Btn primary onClick={() => setDoc(1)}>{t("process")}</Btn> : <Tag tone={doc === 2 ? "ok" : "wait"}>{doc === 2 ? t("approved") : t("review")}</Tag>}
        </div>
        {doc > 0 && (
          <>
            <dl className="rounded-md border border-neutral-200 text-sm">
              {(t.raw("fields") as string[][]).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-neutral-100 px-3 py-2 last:border-0">
                  <dt className="text-neutral-500">{k}</dt>
                  <dd className="text-right font-medium text-neutral-900">{v}</dd>
                </div>
              ))}
            </dl>
            {doc === 1 && <div className="mt-3"><Btn primary onClick={() => setDoc(2)}>{t("approve")}</Btn></div>}
          </>
        )}
        <Note>{doc === 2 && t("saved")}</Note>
      </Block>
      <Block title={t("automations")}>
        <ul>
          {rules.map((rule, i) => (
            <li key={rule} className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 py-2 text-sm">
              <span className="text-neutral-900">{rule}</span>
              <span className="flex items-center gap-2">
                <Tag tone={on[i] ? "ok" : "off"}>{on[i] ? t("active") : t("off")}</Tag>
                <Btn onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>{on[i] ? t("turnOff") : t("turnOn")}</Btn>
              </span>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  );
}
