"use client";

import { useTranslations } from "next-intl";
import { Map } from "lucide-react";
import { Block, Page, Table, Tag } from "@/components/demo/ui";

const STATE = [0, 0, 1, 2];
const TONES = ["ok", "wait", "off"] as const;

export default function ProgressPage() {
  const t = useTranslations("demo.progress");
  const states = t.raw("states") as string[];
  const steps = useTranslations("recorrido").raw("steps") as { tag: string; title: string }[];
  const deliverables = t.raw("deliverables") as string[];
  const tag = (i: number) => <Tag key="s" tone={TONES[STATE[i]]}>{states[STATE[i]]}</Tag>;

  return (
    <Page icon={Map} title={t("title")} lead={t("lead")}>
      <Block title={t("stages")}>
        <Table label={t("stages")} head={t.raw("head") as string[]} rows={steps.map((s, i) => [s.title, s.tag, tag(i)])} />
      </Block>
      <Block title={t("deliverablesTitle")}>
        <Table label={t("deliverablesTitle")} head={t.raw("deliverablesHead") as string[]} rows={deliverables.map((d, i) => [d, tag(i)])} />
      </Block>
    </Page>
  );
}
