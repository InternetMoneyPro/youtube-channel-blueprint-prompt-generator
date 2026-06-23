import { motion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'

export default function ToolSelect({ onSelect }) {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">Select a Tool</h1>
      <p className="mt-2 text-sm text-slate-400">
        Choose the AI you'll build your faceless YouTube channel blueprint with.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <motion.button
          whileHover={{ y: -4 }}
          onClick={onSelect}
          className="group flex flex-col items-center rounded-2xl border border-brand/50 bg-card p-8 text-center ring-1 ring-brand/30 transition hover:border-brand hover:ring-brand"
        >
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white">
            <BookOpen className="h-8 w-8 text-brand" />
          </div>
          <h3 className="mt-5 text-xl font-bold text-white">NotebookLM</h3>
          <p className="mt-1 text-sm text-slate-400">AI-powered research assistant.</p>
          <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand">
            Select Tool
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </motion.button>

        {/* Locked placeholders communicate this build is NotebookLM-only */}
        {['More tools coming soon', 'More tools coming soon'].map((t, i) => (
          <div
            key={i}
            className="hidden flex-col items-center justify-center rounded-2xl border border-dashed border-edge bg-card/40 p-8 text-center lg:flex"
          >
            <p className="text-sm text-slate-600">{t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
