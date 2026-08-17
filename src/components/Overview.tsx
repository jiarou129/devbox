import type { ToolMeta } from '../tools/registry'
import { Icon } from './Icon'

export default function Overview({
  tools,
  onSelect,
}: {
  tools: ToolMeta[]
  onSelect: (id: string) => void
}) {
  return (
    <div className="mx-auto max-w-4xl px-5 py-7 sm:px-6 sm:py-9">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
          DevBox · 开发者工具箱
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          常用开发小工具，纯浏览器本地运行，数据不上传。
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300">
              <Icon name={t.icon} className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {t.name}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
