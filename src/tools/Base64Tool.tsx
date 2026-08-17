import { useState } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout, Btn } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

function utf8ToBase64(str: string) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin)
}
function base64ToUtf8(b64: string) {
  const bin = atob(b64)
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export default function Base64Tool() {
  const [mode, setMode] = useStoredState<'encode' | 'decode'>('devbox.base64.mode', 'encode')
  const [input, setInput] = useStoredState('devbox.base64.input', '')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const run = () => {
    if (!input) {
      setOutput('')
      setError('')
      return
    }
    try {
      setOutput(mode === 'encode' ? utf8ToBase64(input) : base64ToUtf8(input))
      setError('')
    } catch {
      setOutput('')
      setError(mode === 'encode' ? '编码失败' : '无效的 Base64 输入')
    }
  }

  const swap = () => {
    setMode(mode === 'encode' ? 'decode' : 'encode')
    setInput(output)
    setOutput('')
    setError('')
  }

  return (
    <ToolLayout icon="base64" title="Base64" desc="UTF-8 安全的编码 / 解码">
      <div className="space-y-3">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            onClick={() => setMode('encode')}
            className={
              'rounded-md px-3 py-1.5 text-sm font-medium ' +
              (mode === 'encode'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300')
            }
          >
            编码
          </button>
          <button
            onClick={() => setMode('decode')}
            className={
              'rounded-md px-3 py-1.5 text-sm font-medium ' +
              (mode === 'decode'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300')
            }
          >
            解码
          </button>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            {mode === 'encode' ? '原文' : 'Base64'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            placeholder={mode === 'encode' ? '输入要编码的文本' : '输入 Base64 字符串'}
            className="h-36 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={run}>{mode === 'encode' ? '编码' : '解码'}</Btn>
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
