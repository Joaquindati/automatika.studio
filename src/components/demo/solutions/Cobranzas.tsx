"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Block, Btn, Note, Table, Tag } from "../ui";

type Invoice = { n: string; client: string; amount: string; due: string; late: boolean };

export default function Cobranzas({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.cobranzas");
  const invoices = t.raw("invoices") as Invoice[];
  const [reminded, setReminded] = useState<string[]>([]);
  const [matched, setMatched] = useState(false);
  const [note, setNote] = useState("");
  const head = t.raw("head") as string[];

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={head} rows={invoices.map((i) => [`${i.n} · ${i.client}`, i.amount, i.due, <Tag key="t" tone={i.late ? "bad" : "off"}>{i.late ? t("nobody") : t("unknown")}</Tag>])} />
        <p className="mt-3 text-sm text-neutral-500">{t("bankToday")}</p>
      </Block>
    );

  return (
    <div className="space-y-8">
      <Block title={t("title")}>
        <Note>{note}</Note>
        <Table
          label={t("title")}
          head={head}
          rows={invoices.map((inv, i) => {
            const paid = i === 0 && matched;
            const sent = reminded.includes(inv.n);
            return [
              `${inv.n} · ${inv.client}`,
              inv.amount,
              inv.due,
              paid ? <Tag key="s" tone="ok">{t("paid")}</Tag>
              : sent ? <Tag key="s" tone="wait">{t("reminded")}</Tag>
              : inv.late ? <Btn key="s" onClick={() => { setReminded([...reminded, inv.n]); setNote(t("sent", { client: inv.client })); }}>{t("remind")}</Btn>
              : <Tag key="s">{t("onTime")}</Tag>,
            ];
          })}
        />
      </Block>
      <Block title={t("bank")}>
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm">
          <span>{t("transfer", { amount: invoices[0].amount, client: invoices[0].client })}</span>
          <Btn primary={!matched} disabled={matched} onClick={() => { setMatched(true); setNote(t("matchedNote", { n: invoices[0].n })); }}>
            {matched ? t("matched") : t("match", { n: invoices[0].n })}
          </Btn>
        </div>
      </Block>
    </div>
  );
}
