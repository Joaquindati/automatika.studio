import { Fragment, type ReactNode } from "react"
import Link from "next/link"

/**
 * Markdown mínimo para los artículos del blog (lib/blog/posts): se renderiza en el servidor,
 * sin dangerouslySetInnerHTML. Soporta ## / ###, párrafos, listas (- y 1.), tablas,
 * > destacado, **negrita** y [links](/ruta) (internos con next/link, externos en otra pestaña).
 */
const linkClass = "text-primary-dark underline underline-offset-2 hover:no-underline"

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let match: RegExpExecArray | null
  let i = 0
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${i++}`
    if (match[1]) {
      nodes.push(<strong key={key} className="font-semibold text-neutral-900">{match[1]}</strong>)
    } else {
      const [label, href] = [match[2], match[3]]
      nodes.push(
        href.startsWith("/") ? (
          <Link key={key} href={href} className={linkClass}>{label}</Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>
        ),
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

const splitRow = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/)
  return (
    <>
      {blocks.map((raw, b) => {
        const block = raw.trim()
        const lines = block.split("\n").map((l) => l.trim())
        const key = `b${b}`
        if (block.startsWith("### ")) {
          return <h3 key={key} className="text-xl font-semibold text-neutral-900 mt-8 mb-3">{renderInline(block.slice(4), key)}</h3>
        }
        if (block.startsWith("## ")) {
          return <h2 key={key} className="text-2xl font-bold font-heading text-neutral-900 mt-12 mb-4">{renderInline(block.slice(3), key)}</h2>
        }
        if (lines.every((l) => l.startsWith("|"))) {
          const [header, , ...rows] = lines
          return (
            <div key={key} className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse text-sm md:text-base">
                <thead>
                  <tr>
                    {splitRow(header).map((cell, c) => (
                      <th key={c} className="border-b-2 border-neutral-300 py-3 pr-4 font-semibold text-neutral-900">{renderInline(cell, `${key}h${c}`)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, r) => (
                    <tr key={r} className="border-b border-neutral-200">
                      {splitRow(row).map((cell, c) => (
                        <td key={c} className="py-3 pr-4 text-neutral-700 align-top">{renderInline(cell, `${key}r${r}c${c}`)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={key} className="list-disc pl-6 my-4 space-y-2 text-neutral-700 leading-relaxed">
              {lines.map((l, i) => <li key={i}>{renderInline(l.slice(2), `${key}-${i}`)}</li>)}
            </ul>
          )
        }
        if (lines.every((l) => /^\d+\. /.test(l))) {
          return (
            <ol key={key} className="list-decimal pl-6 my-4 space-y-2 text-neutral-700 leading-relaxed">
              {lines.map((l, i) => <li key={i}>{renderInline(l.replace(/^\d+\. /, ""), `${key}-${i}`)}</li>)}
            </ol>
          )
        }
        if (block.startsWith("> ")) {
          return (
            <div key={key} className="my-6 rounded-lg border-l-4 border-primary bg-primary-50 px-5 py-4 text-neutral-900">
              {renderInline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), key)}
            </div>
          )
        }
        return (
          <p key={key} className="my-4 text-neutral-700 leading-relaxed text-base md:text-lg">
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                {renderInline(l, `${key}-${i}`)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </>
  )
}

/** Texto plano para wordCount y llms.txt */
export function markdownToText(source: string): string {
  return source
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
    .replace(/^#+\s|^>\s?|^- |^\d+\. /gm, "")
    .replace(/\|/g, " ")
}
