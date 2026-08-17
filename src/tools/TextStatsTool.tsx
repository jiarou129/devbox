import { useMemo } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'

export default function TextStatsTool() {
  const [text, setText] = useStoredState('devbox.textstats.text', '')
  const stats = useMemo(() => {
    const chars = text.length
    const noSpace = text.replace(/\s/g, '').length
    const bytes = new TextEncoder().encode(text).length
    const lines = text === '' ? 0 : text.split(/\r\n|\r|\n/).length
    const words = (text.trim().match(/\S+/g) || []).length
    return { chars, noSpace, bytes, lines, words }
  }, [text])

  const items = [
    { label: '字符数（含空白）', value: stats.chars },
    { label: '字符数（不含空白）', value: stats.noSpace },
    { label: '词数', value: stats.words },
    { label: '行数', value: stats.lines },
    { label: 'UTF-8 字节数', value: stats.bytes },
  ]

  return (
    <ToolLayout icon="text" title="文本统计" desc="字符 / 词 / 行 / 字节计数">
      <div className="space-y-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          placeholder="在此粘贴文本…"
          className="h-40 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
        />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.label}
              className="rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">{it.label}</div>
              <div className="mt-1 font-mono text-xl font-semibold text-slate-800 dark:text-slate-100">
                {it.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  )
}
