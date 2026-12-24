"use client";

/* Piezas de la demo: planas, con bordes finos y radios chicos. El verde marca solo lo importante. */
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function Page({ icon: Icon, title, lead, children }: { icon: LucideIcon; title: string; lead: string; children: ReactNode }) {
  return (
    <div className="space-y-8">
      <header>
        <Icon className="mb-3 h-9 w-9 text-primary-700" strokeWidth={1.6} aria-hidden="true" />
        <h1 className="font-heading text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-[62ch] text-neutral-500">{lead}</p>
      </header>
      {children}
    </div>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0">
      <h2 className="mb-2 border-b border-neutral-200 pb-2 font-heading text-base font-semibold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

type Tone = "ok" | "wait" | "bad" | "off";
const TONES: Record<Tone, string> = {
  ok: "bg-primary-light text-primary-800",
  wait: "bg-amber-100 text-amber-900",
  bad: "bg-red-100 text-red-800",
  off: "bg-neutral-100 text-neutral-700",
};

export function Tag({ tone = "off", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${TONES[tone]}`}>{children}</span>;
}

export function Btn({ children, onClick, primary, pressed, disabled }: { children: ReactNode; onClick?: () => void; primary?: boolean; pressed?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      disabled={disabled}
      className={`min-h-11 cursor-pointer rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 disabled:cursor-default disabled:opacity-50 ${
        primary
          ? "border-primary-700 bg-primary-700 text-white hover:bg-primary-800"
          : pressed
            ? "border-neutral-900 bg-neutral-100 text-neutral-900"
            : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
      }`}
    >
      {children}
    </button>
  );
}

/** Vista de base de datos: la primera columna es el nombre. En celular se desplaza dentro de su caja. */
export function Table({ label, head, rows }: { label: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-max text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            {head.map((h, i) => (
              <th key={i} className="px-2 py-2 font-medium first:pl-0">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-neutral-100">
              {row.map((cell, j) => (
                <td key={j} className="px-2 py-2.5 first:pl-0 first:font-medium first:text-neutral-900">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Stats({ items }: { items: (readonly [ReactNode, string])[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 sm:grid-cols-4">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end bg-white p-4">
          <dt className="text-sm text-neutral-500">{label}</dt>
          <dd className="font-heading text-2xl font-semibold text-neutral-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Barras de una sola serie, con el valor escrito. */
export function Bars({ data, unit = "" }: { data: (readonly [string, number])[]; unit?: string }) {
  const max = Math.max(...data.map(([, v]) => v));
  return (
    <div>
      {data.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[minmax(80px,32%)_1fr_auto] items-center gap-3 py-1.5 text-sm">
          <span>{label}</span>
          <span aria-hidden="true">
            <span className="block h-2.5 rounded-r bg-primary" style={{ width: `${(value / max) * 100}%` }} />
          </span>
          <span className="font-medium tabular-nums text-neutral-900">{value.toLocaleString()}{unit}</span>
        </div>
      ))}
    </div>
  );
}

/** Aviso de lo que acaba de pasar. Siempre montado para que el lector de pantalla lo anuncie. */
export function Note({ children }: { children?: ReactNode }) {
  return <p role="status" className="min-h-6 text-sm font-medium text-primary-800">{children}</p>;
}
