"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Block, Btn, Note, Table, Tag } from "../ui";

type Chat = { name: string; wait: string; msg: string; reply: string; fact: string };

export default function Whatsapp({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.whatsapp");
  const chats = t.raw("chats") as Chat[];
  const [open, setOpen] = useState(0);
  const [handed, setHanded] = useState<number[]>([]);
  const chat = chats[open];

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={t.raw("head") as string[]} rows={chats.map((c) => [c.name, c.msg, <Tag key="w" tone="bad">{c.wait}</Tag>])} />
      </Block>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <Block title={t("inbox")}>
        <ul>
          {chats.map((c, i) => (
            <li key={c.name}>
              <button type="button" onClick={() => setOpen(i)} aria-pressed={open === i} className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 text-left text-sm ${open === i ? "bg-neutral-100 font-medium text-neutral-900" : "hover:bg-neutral-50"}`}>
                {c.name}
                <Tag tone={handed.includes(i) ? "wait" : "ok"}>{handed.includes(i) ? t("withPerson") : t("answered")}</Tag>
              </button>
            </li>
          ))}
        </ul>
      </Block>
      <Block title={chat.name}>
        <div className="flex flex-col gap-2 py-2 text-sm">
          <p className="max-w-[85%] rounded-lg bg-neutral-100 px-3 py-2">{chat.msg}</p>
          <p className="max-w-[85%] self-end rounded-lg bg-primary-light px-3 py-2 text-neutral-900">{chat.reply}</p>
        </div>
        <p className="mb-3 text-sm text-neutral-500">{chat.fact}</p>
        <Btn disabled={handed.includes(open)} onClick={() => setHanded((h) => [...h, open])}>{t("handoff")}</Btn>
        <Note>{handed.includes(open) && t("handoffDone")}</Note>
      </Block>
    </div>
  );
}
