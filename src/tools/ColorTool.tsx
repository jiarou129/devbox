import { useMemo } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { ToolLayout } from '../components/ToolLayout'
import { CopyButton } from '../components/CopyButton'

function hexToRgb(hex: string) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim())
  if (!m) return null
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2
  const d = max - min
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      default:
        h = (r - g) / d + 4
    }
    h *= 60
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export default function ColorTool() {
  const [hex, setHex] = useStoredState('devbox.color.hex', '#6366f1')
  const rgb = useMemo(() => hexToRgb(hex), [hex])
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null
  const validHex = rgb
    ? '#' + [rgb.r, rgb.g, rgb.b].map((x) => x.toString(16).padStart(2, '0')).join('')
    : '#000000'

  return (
    <ToolLayout icon="color" title="颜色转换" desc="HEX ⇄ RGB ⇄ HSL，带取色器与预览">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={validHex}
            onChange={(e) => setHex(e.target.value)}
            aria-label="取色器"
            className="h-12 w-12 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700"
          />
          <div className="flex-1">
            <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
              HEX
            </label>
            <input
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              spellCheck={false}
              placeholder="#6366f1"
              className="w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
            />
          </div>
        </div>
        {!rgb && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            无效的 HEX 颜色（需形如 #rrggbb）
          </div>
        )}
        {rgb && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <div
                className="h-14 w-14 shrink-0 rounded-lg border border-black/10"
                style={{ background: validHex }}
              />
              <div className="text-xs text-slate-500 dark:text-slate-400">实时预览</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">RGB</span>
                <div className="flex min-w-0 items-center gap-2">
                  <code className="break-all font-mono text-sm text-slate-800 dark:text-slate-100">
                    rgb({rgb.r}, {rgb.g}, {rgb.b})
                  </code>
                  <CopyButton text={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
                </div>
              </div>
              {hsl && (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                  <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                    HSL
                  </span>
                  <div className="flex min-w-0 items-center gap-2">
                    <code className="break-all font-mono text-sm text-slate-800 dark:text-slate-100">
                      hsl({hsl.h}, {hsl.s}%, {hsl.l}%)
                    </code>
                    <CopyButton text={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </ToolLayout>
  )
}
