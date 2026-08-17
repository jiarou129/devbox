import { useState } from 'react'
import { tools } from './tools/registry'
import Sidebar from './components/Sidebar'
import Overview from './components/Overview'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [active, setActive] = useState<string | null>(null)
  const current = tools.find((t) => t.id === active)
  const { theme, toggle } = useTheme()

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-800 dark:bg-slate-950 dark:text-slate-100 md:flex-row">
      <Sidebar
        tools={tools}
        active={active}
        onSelect={(id) => setActive(id)}
        onHome={() => setActive(null)}
        theme={theme}
        onToggleTheme={toggle}
      />
      <main className="min-w-0 flex-1">
        {current ? <current.Component /> : <Overview tools={tools} onSelect={setActive} />}
      </main>
    </div>
  )
}
