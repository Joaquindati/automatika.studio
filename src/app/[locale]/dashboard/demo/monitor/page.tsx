"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Activity } from "lucide-react";
import { Btn, Page, Table, Tag } from "@/components/demo/ui";

const TONES = ["ok", "wait", "bad"] as const;
const STATE = [0, 0, 1, 0, 2];

export default function MonitorPage() {
  const t = useTranslations("demo.monitor");
  const states = t.raw("states") as string[];
  const rows = t.raw("rows") as string[][];
  const [filter, setFilter] = useState<number | null>(null);

  return (
    <Page icon={Activity} title={t("title")} lead={t("lead")}>
      <div className="flex flex-wrap gap-2">
        <Btn pressed={filter === null} onClick={() => setFilter(null)}>{t("all")}</Btn>
        {states.map((s, i) => <Btn key={s} pressed={filter === i} onClick={() => setFilter(i)}>{s}</Btn>)}
      </div>
      <Table
        label={t("title")}
        head={t.raw("head") as string[]}
        rows={rows
          .map(([name, last], i) => ({ name, last, state: STATE[i] }))
          .filter((r) => filter === null || r.state === filter)
          .map((r) => [r.name, r.last, <Tag key="s" tone={TONES[r.state]}>{states[r.state]}</Tag>])}
      />
    </Page>
  );
}
