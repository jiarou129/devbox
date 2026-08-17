import { useState } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function fmt(d: Date) {
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  )
}

export default function Timestamp() {
  const [value, setValue] = useStoredState('devbox.timestamp.value', '')
  const [now, setNow] = useState(() => Date.now())

  const info: { label: string; text: string }[] = []
  let error = ''
  const v = value.trim()
  if (v) {
    if (/^\d+$/.test(v)) {
      const n = Number(v)
      const ms = v.length <= 10 ? n * 1000 : n
      const d = new Date(ms)
      if (isNaN(d.getTime())) error = '无效的时间戳'
      else
        info.push(
          { label: '本地时间', text: fmt(d) },
          { label: 'UTC 时间', text: d.toUTCString() },
          { label: '秒级时间戳', text: String(Math.floor(ms / 1000)) },
          { label: '毫秒时间戳', text: String(ms) },
        )
    } else {
      const d = new Date(v)
      if (isNaN(d.getTime())) error = '无法解析的日期字符串'
      else
        info.push(
          { label: '本地时间', text: fmt(d) },
          { label: 'UTC 时间', text: d.toUTCString() },
          { label: '秒级时间戳', text: String(Math.floor(d.getTime() / 1000)) },
          { label: '毫秒时间戳', text: String(d.getTime()) },
        )
    }
  }

  const cur = new Date(now)
  return (
    <ToolLayout icon="clock" title="时间戳转换" desc="时间戳 ⇄ 日期，自动识别秒 / 毫秒">
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-slate-500 dark:text-slate-400">当前时间</div>
              <div className="truncate font-mono text-sm text-slate-800 dark:text-slate-100">
                {fmt(cur)}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <CopyButton text={String(Math.floor(now / 1000))} className="!px-2" />
              <button
                onClick={() => setNow(Date.now())}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                刷新
              </button>
            </div>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            输入时间戳（秒 / 毫秒）或日期字符串
          </label>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="例如：1700000000 或 2026-08-17 09:33:00"
            className="w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            {error}
          </div>
        )}
        {info.length > 0 && (
          <div className="space-y-2">
            {info.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                  {row.label}
                </span>
                <div className="flex min-w-0 items-center gap-2">
                  <span className="break-all font-mono text-sm text-slate-800 dark:text-slate-100">
                    {row.text}
                  </span>
                  <CopyButton text={row.text} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
