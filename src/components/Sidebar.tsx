import type { ToolMeta } from '../tools/registry'
import { Icon } from './Icon'
import type { Theme } from '../hooks/useTheme'

export default function Sidebar({
  tools,
  active,
  onSelect,
  onHome,
  theme,
  onToggleTheme,
}: {
  tools: ToolMeta[]
  active: string | null
  onSelect: (id: string) => void
  onHome: () => void
  theme: Theme
  onToggleTheme: () => void
}) {
  return (
    <aside className="flex shrink-0 flex-row items-center gap-2 overflow-x-auto border-b border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 md:w-60 md:flex-col md:items-stretch md:gap-1 md:overflow-visible md:border-b-0 md:border-r md:p-4">
      <div className="flex shrink-0 items-center gap-2">
        <button onClick={onHome} className="flex items-center gap-2" aria-label="返回首页">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white">
            D
          </div>
          <span className="hidden text-base font-semibold text-slate-800 dark:text-slate-100 md:block">
            DevBox
          </span>
        </button>
        <button
          onClick={onToggleTheme}
          aria-label="切换深浅色"
          title={theme === 'dark' ? '切换到亮色' : '切换到暗色'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex flex-row gap-1 md:flex-col">
        {tools.map((t) => {
          const isActive = active === t.id
          return (
            <button
              key={t.id}
              onClick={() => onSelect(t.id)}
              className={
                'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ' +
                (isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')
              }
            >
              <Icon name={t.icon} className="h-5 w-5 shrink-0" />
              <span className="whitespace-nowrap">{t.name}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
