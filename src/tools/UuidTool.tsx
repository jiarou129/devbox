import { useState } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout, Btn } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

export default function UuidTool() {
  const [count, setCount] = useStoredState('devbox.uuid.count', 1)
  const [list, setList] = useState<string[]>([])

  const generate = () => {
    const n = Math.min(Math.max(Number(count) || 1, 1), 100)
    setList(Array.from({ length: n }, () => crypto.randomUUID()))
  }

  return (
    <ToolLayout icon="uuid" title="UUID 生成" desc="基于 crypto.randomUUID 的 v4 随机标识">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400">数量</label>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-24 rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
          <Btn onClick={generate}>生成</Btn>
          {list.length > 0 && (
            <Btn onClick={() => setList([])} variant="ghost">
              清空
            </Btn>
          )}
        </div>
        {list.length > 0 && (
          <div className="space-y-1.5">
            {list.map((u, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <code className="break-all font-mono text-sm text-slate-800 dark:text-slate-100">
                  {u}
                </code>
                <CopyButton text={u} />
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
