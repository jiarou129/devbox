import { useState } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout, Btn } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

export default function JsonFormatter() {
  const [input, setInput] = useStoredState('devbox.json.input', '')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const run = (indent: number | undefined) => {
    if (!input.trim()) {
      setOutput('')
      setError('')
      return
    }
    try {
      const obj = JSON.parse(input)
      setOutput(JSON.stringify(obj, null, indent))
      setError('')
    } catch (e) {
      setError((e as Error).message)
      setOutput('')
    }
  }

  return (
    <ToolLayout icon="json" title="JSON 格式化" desc="美化、压缩与语法校验">
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            输入
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder='{"hello":"world"}'
            className="h-40 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={() => run(2)}>格式化</Btn>
          <Btn onClick={() => run(undefined)} variant="ghost">
            压缩
          </Btn>
          <Btn onClick={() => run(4)} variant="ghost">
            4 空格
          </Btn>
          <Btn
            onClick={() => {
              setInput('')
              setOutput('')
              setError('')
            }}
            variant="ghost"
          >
            清空
          </Btn>
          <div className="ml-auto">
            <CopyButton text={output} />
          </div>
        </div>
        {error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            语法错误：{error}
          </div>
        ) : (
          <pre className="min-h-[6rem] whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            {output || '结果将显示在这里'}
          </pre>
        )}
      </div>
    </ToolLayout>
  )
}
