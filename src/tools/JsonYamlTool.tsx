import { useState } from 'react'
import YAML from 'yaml'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout, Btn } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

export default function JsonYamlTool() {
  const [mode, setMode] = useStoredState<'toYaml' | 'toJson'>('devbox.jsonyaml.mode', 'toYaml')
  const [input, setInput] = useStoredState('devbox.jsonyaml.input', '')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const run = () => {
    if (!input.trim()) {
      setOutput('')
      setError('')
      return
    }
    try {
      if (mode === 'toYaml') {
        setOutput(YAML.stringify(JSON.parse(input)))
      } else {
        setOutput(JSON.stringify(YAML.parse(input), null, 2))
      }
      setError('')
    } catch (e) {
      setOutput('')
      setError((e as Error).message)
    }
  }

  const swap = () => {
    setMode(mode === 'toYaml' ? 'toJson' : 'toYaml')
    setInput(output)
    setOutput('')
    setError('')
  }

  return (
    <ToolLayout icon="file" title="JSON ⇄ YAML" desc="双向转换，支持嵌套结构">
      <div className="space-y-3">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            onClick={() => setMode('toYaml')}
            className={
              'rounded-md px-3 py-1.5 text-sm font-medium ' +
              (mode === 'toYaml' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300')
            }
          >
            JSON → YAML
          </button>
          <button
            onClick={() => setMode('toJson')}
            className={
              'rounded-md px-3 py-1.5 text-sm font-medium ' +
              (mode === 'toJson' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300')
            }
          >
            YAML → JSON
          </button>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            {mode === 'toYaml' ? 'JSON' : 'YAML'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder={mode === 'toYaml' ? '{"name":"DevBox","tools":[1,2,3]}' : 'name: DevBox\ntools:\n  - 1\n  - 2'}
            className="h-40 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={run}>{mode === 'toYaml' ? '转为 YAML' : '转为 JSON'}</Btn>
          <Btn onClick={swap} variant="ghost">
            ⇄ 交换
          </Btn>
          <div className="ml-auto">
            <CopyButton text={output} />
          </div>
        </div>
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            {error}
          </div>
        )}
        <pre className="min-h-[5rem] whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          {output || '结果将显示在这里'}
        </pre>
      </div>
    </ToolLayout>
  )
}
