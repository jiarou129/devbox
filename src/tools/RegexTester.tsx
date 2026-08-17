import { useMemo } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'

interface MatchRow {
  index: number
  value: string
  groups: string[]
}

export default function RegexTester() {
  const [pattern, setPattern] = useStoredState('devbox.regex.pattern', '')
  const [flags, setFlags] = useStoredState('devbox.regex.flags', 'g')
  const [text, setText] = useStoredState('devbox.regex.text', '')

  const { matches, error } = useMemo(() => {
    if (!pattern) return { matches: [] as MatchRow[], error: '' }
    let rx: RegExp
    try {
      rx = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g')
    } catch (e) {
      return { matches: [] as MatchRow[], error: (e as Error).message }
    }
    const rows: MatchRow[] = []
    let m: RegExpExecArray | null
    let guard = 0
    while ((m = rx.exec(text)) !== null) {
      rows.push({ index: m.index, value: m[0], groups: m.slice(1) })
      if (m.index === rx.lastIndex) rx.lastIndex++
      if (++guard > 5000) break
    }
    return { matches: rows, error: '' }
  }, [pattern, flags, text])

  return (
    <ToolLayout icon="regex" title="正则测试" desc="实时匹配、位置与捕获分组">
      <div className="space-y-3">
        <div className="flex items-center rounded-lg border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-800">
          <span className="font-mono text-slate-400 dark:text-slate-500">/</span>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="pattern"
            spellCheck={false}
            className="w-full bg-transparent px-1 py-2.5 font-mono text-sm text-slate-800 outline-none dark:text-slate-100"
          />
          <span className="font-mono text-slate-400 dark:text-slate-500">/</span>
          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="g"
            spellCheck={false}
            className="w-16 bg-transparent px-1 py-2.5 font-mono text-sm text-slate-800 outline-none dark:text-slate-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            测试文本
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
            placeholder="在此粘贴待匹配的文本…"
            className="h-36 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            正则错误：{error}
          </div>
        )}
        <div className="text-xs text-slate-500 dark:text-slate-400">共 {matches.length} 处匹配</div>
        <div className="space-y-1.5">
          {matches.map((r, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex items-center gap-2">
                <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  #{i + 1}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">@ {r.index}</span>
                <code className="break-all font-mono text-sm text-slate-800 dark:text-slate-100">
                  {r.value || '(空)'}
                </code>
              </div>
              {r.groups.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {r.groups.map((g, gi) => (
                    <span
                      key={gi}
                      className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    >
                      ${gi + 1}: {g || '(空)'}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {!error && matches.length === 0 && (
            <div className="text-sm text-slate-400 dark:text-slate-500">暂无匹配</div>
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
