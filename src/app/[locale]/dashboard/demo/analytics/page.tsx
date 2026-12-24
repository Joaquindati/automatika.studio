"use client";

import { useLocale, useTranslations } from "next-intl";
import { BarChart3 } from "lucide-react";
import { Bars, Block, Page, Stats } from "@/components/demo/ui";

const MONTHS = [18, 24, 27, 33, 38, 42];
const BY_AUTOMATION = [16, 11, 8, 5, 2];

export default function AnalyticsPage() {
  const t = useTranslations("demo.analytics");
  const locale = useLocale();
  const month = new Intl.DateTimeFormat(locale, { month: "long" });
  const names = (useTranslations("demo.monitor").raw("rows") as string[][]).map((r) => r[0]);
  const kpis = t.raw("kpis") as string[];
  const now = new Date();

  return (
    <Page icon={BarChart3} title={t("title")} lead={t("lead")}>
      <Stats items={[["42 h", kpis[0]], ["1.284", kpis[1]], ["98 %", kpis[2]], [1, kpis[3]]]} />
      <Block title={t("byMonth")}>
        <Bars unit=" h" data={MONTHS.map((v, i) => [month.format(new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)), v] as const)} />
      </Block>
      <Block title={t("byAutomation")}>
        <Bars unit=" h" data={names.map((n, i) => [n, BY_AUTOMATION[i]] as const)} />
      </Block>
    </Page>
  );
}
