"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import { Btn, Note, Page, Table } from "@/components/demo/ui";

export default function ReportsPage() {
  const t = useTranslations("demo.reports");
  const rows = t.raw("rows") as string[][];
  const [note, setNote] = useState("");

  return (
    <Page icon={FileText} title={t("title")} lead={t("lead")}>
      <div>
        <Note>{note}</Note>
        <Table
          label={t("title")}
          head={t.raw("head") as string[]}
          rows={rows.map(([name, format, when]) => [name, format, when, <Btn key="b" onClick={() => setNote(t("sent", { name }))}>{t("send")}</Btn>])}
        />
      </div>
    </Page>
  );
}
