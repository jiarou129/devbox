import { useMemo } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

function b64urlDecode(s: string) {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/')
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : ''
  const bin = atob(b64 + pad)
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

function pretty(s: string) {
  try {
    return JSON.stringify(JSON.parse(s), null, 2)
  } catch {
    return s
  }
}

export default function JwtTool() {
  const [token, setToken] = useStoredState('devbox.jwt.token', '')
  const { header, payload, sig, error } = useMemo(() => {
    if (!token.trim()) return { header: '', payload: '', sig: '', error: '' }
    const parts = token.trim().split('.')
    if (parts.length !== 3) {
      return { header: '', payload: '', sig: '', error: 'JWT 应由 3 段以「.」分隔' }
    }
    try {
      const h = pretty(b64urlDecode(parts[0]))
      const p = pretty(b64urlDecode(parts[1]))
      return { header: h, payload: p, sig: parts[2], error: '' }
    } catch {
      return {
        header: '',
        payload: '',
        sig: '',
        error: '无法解码（Header / Payload 不是合法的 Base64Url JSON）',
      }
    }
  }, [token])

  return (
    <ToolLayout icon="jwt" title="JWT 解析" desc="解码 Header / Payload，仅展示不校验签名">
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            JWT（eyJ... 三段式）
          </label>
          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            spellCheck={false}
            placeholder="粘贴完整的 JWT 令牌…"
            className="h-28 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
          />
        </div>
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            {error}
          </div>
        )}
        {!error && header && (
          <div className="space-y-3">
            <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-slate-700">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Header</span>
                <CopyButton text={header} />
              </div>
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words p-3 font-mono text-sm text-slate-800 dark:text-slate-100">
                {header}
              </pre>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-slate-700">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Payload</span>
                <CopyButton text={payload} />
              </div>
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words p-3 font-mono text-sm text-slate-800 dark:text-slate-100">
                {payload}
              </pre>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
              <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                Signature
              </span>
              <div className="flex min-w-0 items-center gap-2">
                <code className="truncate font-mono text-sm text-slate-800 dark:text-slate-100">
                  {sig}
                </code>
                <CopyButton text={sig} />
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
