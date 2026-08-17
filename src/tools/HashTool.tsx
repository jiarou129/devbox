import { useEffect, useState } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

const ALGOS: { id: string; label: string }[] = [
  { id: 'SHA-1', label: 'SHA-1' },
  { id: 'SHA-256', label: 'SHA-256' },
  { id: 'SHA-384', label: 'SHA-384' },
  { id: 'SHA-512', label: 'SHA-512' },
]

async function digest(algo: string, text: string) {
  const data = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest(algo, data)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export default function HashTool() {
  const [input, setInput] = useStoredState('devbox.hash.input', '')
  const [results, setResults] = useState<Record<string, string>>({})
  const [unsupported, setUnsupported] = useState(false)

  useEffect(() => {
    let alive = true
    if (!input) {
      setResults({})
      return
    }
    if (!crypto.subtle) {
      setUnsupported(true)
      return
    }
    setUnsupported(false)
    void (async () => {
      const out: Record<string, string> = {}
      for (const a of ALGOS) {
        try {
          out[a.id] = await digest(a.id, input)
        } catch {
          out[a.id] = '—'
        }
      }
      if (alive) setResults(out)
    })()
    return () => {
      alive = false
    }
  }, [input])

  return (
    <ToolLayout icon="hash" title="Hash 摘要" desc="基于 Web Crypto 的 SHA 系列（浏览器本地计算）">
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            输入文本
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder="输入要计算摘要的内容…"
            className="h-28 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        {unsupported && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
            当前环境不支持 Web Crypto（需 https 或 localhost 访问）。
          </div>
        )}
        <div className="space-y-2">
          {ALGOS.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                {a.label}
              </span>
              <div className="flex min-w-0 items-center gap-2">
                <code className="block truncate font-mono text-sm text-slate-800 dark:text-slate-100">
                  {results[a.id] || '—'}
                </code>
                <CopyButton text={results[a.id] ?? ''} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  )
}
