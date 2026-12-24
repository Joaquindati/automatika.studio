"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bars, Block, Btn, Stats, Table } from "../ui";

const PERIODS = [
  { sales: "4.2 M", orders: 86, ticket: "49 K", margin: "31 %", bars: [21, 34, 18, 13] },
  { sales: "17.8 M", orders: 352, ticket: "51 K", margin: "29 %", bars: [96, 128, 74, 54] },
];

export default function Reportes({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.reportes");
  const [period, setPeriod] = useState(0);
  const [explain, setExplain] = useState(false);
  const kpis = t.raw("kpis") as string[];
  const sellers = t.raw("sellers") as string[];
  const data = PERIODS[period];

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={t.raw("head") as string[]} rows={t.raw("files") as string[][]} />
        <p className="mt-3 text-sm text-neutral-500">{t("todayNote")}</p>
      </Block>
    );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {(t.raw("periods") as string[]).map((label, i) => (
          <Btn key={label} pressed={period === i} onClick={() => { setPeriod(i); setExplain(false); }}>{label}</Btn>
        ))}
      </div>
      <Stats items={[[data.sales, kpis[0]], [data.orders, kpis[1]], [data.ticket, kpis[2]], [data.margin, kpis[3]]]} />
      <Block title={t("bySeller")}>
        <Bars data={sellers.map((s, i) => [s, data.bars[i]] as const)} />
      </Block>
      <div>
        <Btn primary onClick={() => setExplain(true)}>{t("ask")}</Btn>
        <div role="status">
          {explain && <p className="mt-3 rounded-md border-l-2 border-primary bg-neutral-50 p-4 text-sm">{(t.raw("answers") as string[])[period]}</p>}
        </div>
      </div>
    </div>
  );
}
