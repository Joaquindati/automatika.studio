"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Block, Btn, Note, Table, Tag } from "../ui";

const ORDERS = [
  { id: 318, client: 0, product: 0, qty: 12, stage: 0 },
  { id: 317, client: 1, product: 1, qty: 6, stage: 0 },
  { id: 316, client: 2, product: 0, qty: 20, stage: 1 },
  { id: 315, client: 0, product: 2, qty: 4, stage: 2 },
];
const STOCK = [96, 40, 18];

export default function Pedidos({ auto }: { auto: boolean }) {
  const t = useTranslations("demo.pedidos");
  const clients = t.raw("clients") as string[];
  const products = t.raw("products") as string[];
  const stages = t.raw("stages") as string[];
  const [orders, setOrders] = useState(ORDERS);
  const [stock, setStock] = useState(STOCK);
  const [note, setNote] = useState("");

  if (!auto)
    return (
      <Block title={t("todayTitle")}>
        <Table label={t("todayTitle")} head={t.raw("head") as string[]} rows={(t.raw("copies") as string[][]).map(([where, qty, who]) => [where, qty, who])} />
        <p className="mt-3 text-sm"><Tag tone="bad">{t("mismatch")}</Tag></p>
      </Block>
    );

  const advance = (id: number) => {
    const order = orders.find((o) => o.id === id)!;
    setOrders(orders.map((o) => (o.id === id ? { ...o, stage: o.stage + 1 } : o)));
    if (order.stage === 0) {
      setStock(stock.map((s, i) => (i === order.product ? s - order.qty : s)));
      setNote(t("prepared", { id, qty: order.qty }));
    } else setNote(t("shipped", { id }));
  };

  return (
    <div className="space-y-8">
      <Block title={t("board")}>
        <Note>{note}</Note>
        <div className="grid gap-4 sm:grid-cols-3">
          {stages.map((stage, s) => (
            <div key={stage}>
              <h3 className="mb-2 text-sm font-medium text-neutral-500">{stage}</h3>
              {orders.filter((o) => o.stage === s).map((o) => (
                <div key={o.id} className="mb-2 rounded-md border border-neutral-200 p-3 text-sm">
                  <p className="font-medium text-neutral-900">#{o.id} · {clients[o.client]}</p>
                  <p className="text-neutral-500">{o.qty} × {products[o.product]}</p>
                  {s < 2 && <div className="mt-2"><Btn onClick={() => advance(o.id)}>{t("move", { stage: stages[s + 1] })}</Btn></div>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Block>
      <Block title={t("stock")}>
        <Table label={t("stock")} head={t.raw("stockHead") as string[]} rows={products.map((p, i) => [p, stock[i], <Tag key="s" tone={stock[i] < 20 ? "wait" : "ok"}>{stock[i] < 20 ? t("low") : t("fine")}</Tag>])} />
      </Block>
    </div>
  );
}
