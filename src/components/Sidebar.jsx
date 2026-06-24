import { motion } from 'framer-motion'
import {
  MessageSquare,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Youtube,
} from 'lucide-react'

const NAV = [
  { icon: Sparkles, label: 'Prompt Maker', active: true },
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 264 }}
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      className="relative z-20 flex h-full flex-col border-r border-edge bg-panel/80 backdrop-blur"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 py-5">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 ring-1 ring-brand/40">
          <Youtube className="h-5 w-5 text-brand" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight text-white">
              Channel Blueprint
            </p>
            <p className="truncate text-[11px] text-slate-400">Prompt Generator</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="px-3">
        {!collapsed && (
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Tools
          </p>
        )}
        <nav className="space-y-1">
          {NAV.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                active
                  ? 'bg-brand text-white shadow-lg shadow-brand/30'
                  : 'text-slate-400'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </div>
          ))}
        </nav>
      </div>

      {/* How-to card */}
      {!collapsed && (
        <div className="mx-3 mt-6 rounded-xl border border-edge bg-card/70 p-4">
          <div className="mb-2 flex items-center gap-2 text-emerald-400">
            <MessageSquare className="h-4 w-4" />
            <span className="text-xs font-semibold">For NotebookLM</span>
          </div>
          <p className="text-[12px] leading-relaxed text-slate-400">
            Build from scratch or clone an existing channel, then add the
            generated document as a source in NotebookLM to build your faceless
            channel blueprint.
          </p>
        </div>
      )}

      <div className="mt-auto p-3">
        <button
          onClick={onToggle}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-card hover:text-white"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-[18px] w-[18px]" />
          ) : (
            <>
              <PanelLeftClose className="h-[18px] w-[18px]" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </motion.aside>
  )
}
